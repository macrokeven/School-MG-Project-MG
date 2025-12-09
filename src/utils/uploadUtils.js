import axios from 'axios';
import ServerApi from './ServerApi';

/**
 * 延遲函數
 * @param {number} ms - 延遲毫秒數
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 帶重試的分塊上傳
 * @param {string} url - 上傳URL
 * @param {Blob} chunk - 文件分塊
 * @param {Object} headers - 請求頭
 * @param {number} maxRetries - 最大重試次數
 * @param {number} retryDelay - 重試延遲（毫秒）
 */
async function uploadChunkWithRetry(url, chunk, headers, maxRetries = 3, retryDelay = 3000) {
  let lastError;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      await axios.post(url, chunk, { headers });
      return; // 成功，直接返回
    } catch (error) {
      lastError = error;
      const isLastAttempt = attempt === maxRetries;

      if (!isLastAttempt) {
        console.warn(`上傳失敗（第 ${attempt + 1}/${maxRetries + 1} 次嘗試），${retryDelay / 1000}秒後重試...`, error.message);
        await sleep(retryDelay);
      }
    }
  }

  // 所有重試都失敗，拋出最後一次的錯誤
  throw new Error(`上傳失敗，已重試 ${maxRetries} 次：${lastError.message}`);
}

/**
 * 上傳單個文件到雲存儲
 * @param {File} file - 要上傳的文件對象
 * @param {string} fileKey - 文件分類標識（如 'glasses'）
 * @param {string} targetPath - 目標存儲路徑（已廢棄，服務器端自動生成）
 * @param {string} commonId - 關聯的產品ID（可選）
 * @param {function} onProgress - 上傳進度回調 (percent) => {}
 * @returns {Promise<Object>} 返回文件信息對象
 */
export async function uploadSingleFile(file, fileKey = 'glasses', targetPath = null, commonId = null, onProgress = null) {
  // 第一步：創建上傳會話（不再需要 uri，服務器端自動生成）
  const sessionRes = await ServerApi.Upload.createUploadSession(
    file.size,
    file.type || 'image/jpeg',
    commonId
  );

  if (sessionRes.status !== 0) {
    throw new Error(sessionRes.message || `創建「${file.name}」的上傳會話失敗`);
  }

  const data = sessionRes.data || {};
  const uploadSession = data.uploadSession;
  const fileInfo = data.fileInfo;

  if (!uploadSession || !uploadSession.session_id) {
    throw new Error('上傳會話返回數據不完整（缺少 session_id）');
  }

  const sessionId = uploadSession.session_id;
  const chunkSize = uploadSession.chunk_size || 4 * 1024 * 1024; // 默認 4MB
  const uploadBaseUrl = '/letoy-oss-serve';
  const cloudreveToken = uploadSession.token;

  // 第二步：分塊上傳文件
  const totalSize = file.size;
  const totalChunks = Math.ceil(totalSize / chunkSize);

  for (let index = 0; index < totalChunks; index++) {
    const start = index * chunkSize;
    const end = Math.min(start + chunkSize, totalSize);
    const chunk = file.slice(start, end);

    const url = `${uploadBaseUrl}/file/upload/${sessionId}/${index}`;

    // 使用帶重試的上傳函數
    await uploadChunkWithRetry(
      url,
      chunk,
      {
        'Authorization': cloudreveToken || '',
        'Content-Type': 'application/octet-stream',
      },
      3, // 最大重試3次
      3000 // 每次重試間隔3秒
    );

    // 調用進度回調
    if (onProgress && typeof onProgress === 'function') {
      const percent = Math.round(((index + 1) / totalChunks) * 100);
      onProgress(percent);
    }
  }

  // 返回文件信息
  return {
    fileId: fileInfo.fileId,
    fileKey: fileInfo.fileKey,
    fileName: fileInfo.fileName,
    filePath: fileInfo.filePath,
    fileServerPath: fileInfo.fileServerPath,
    fileType: fileInfo.fileType,
    fileSize: fileInfo.fileSize,
    uploaderUid: fileInfo.uploaderUid,
  };
}

/**
 * 批量上傳多個文件
 * @param {File[]} files - 文件數組
 * @param {string} fileKey - 文件分類標識
 * @param {string} targetPath - 目標存儲路徑（已廢棄，服務器端自動生成）
 * @param {string} commonId - 關聯的產品ID（可選）
 * @param {function} onProgress - 總體進度回調 (current, total, percent) => {}
 * @returns {Promise<Object[]>} 返回文件信息數組
 */
export async function uploadMultipleFiles(files, fileKey = 'glasses', targetPath = null, commonId = null, onProgress = null) {
  const results = [];
  const total = files.length;

  for (let i = 0; i < total; i++) {
    const file = files[i];

    const fileInfo = await uploadSingleFile(file, fileKey, targetPath, commonId, (percent) => {
      // 單個文件上傳進度
      if (onProgress && typeof onProgress === 'function') {
        const overall = Math.round(((i + percent / 100) / total) * 100);
        onProgress(i + 1, total, overall);
      }
    });

    results.push(fileInfo);
  }

  return results;
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字節數
 * @returns {string} 格式化後的大小
 */
export function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '0 B';

  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;

  if (bytes < KB) return `${bytes} B`;
  if (bytes < MB) return `${(bytes / KB).toFixed(1)} KB`;
  if (bytes < GB) return `${(bytes / MB).toFixed(1)} MB`;
  return `${(bytes / GB).toFixed(2)} GB`;
}

/**
 * 驗證文件類型
 * @param {File} file - 文件對象
 * @param {string[]} allowedTypes - 允許的文件類型數組，如 ['image/jpeg', 'image/png']
 * @returns {boolean}
 */
export function validateFileType(file, allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']) {
  return allowedTypes.includes(file.type);
}

/**
 * 驗證文件大小
 * @param {File} file - 文件對象
 * @param {number} maxSize - 最大文件大小（字節），默認 10MB
 * @returns {boolean}
 */
export function validateFileSize(file, maxSize = 10 * 1024 * 1024) {
  return file.size <= maxSize;
}

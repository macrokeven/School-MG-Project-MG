// data/all-clips-by-series.ts
import { ClipsInfo } from "../types";
import {allClips} from "./all-clips-array";


/**
 * 按 series 分组，输出 Record<series, ClipsInfo[]>
 */
const clipDataBySeries: Record<string, ClipsInfo[]> = allClips.reduce(
    (acc, clip) => {
        if (!acc[clip.series]) {
            acc[clip.series] = [];
        }
        acc[clip.series].push(clip);
        return acc;
    },
    {} as Record<string, ClipsInfo[]>
);

export default clipDataBySeries;
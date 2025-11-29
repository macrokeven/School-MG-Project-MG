// src/data/all-glass-colors.js

// 可选：用 JSDoc 给编辑器类型提示（不影响打包）
// /**
//  * @typedef {{ id: string, name: string, color: string }} GlassColor
//  */

/** @type {Array<{id:string,name:string,color:string}>} */
export const allColors = [
    { id: "EA001", name: "咖啡色", color: "#6e5d5a" },
    { id: "EA002", name: "順聖色", color: "#773d5e" },
    { id: "EA010", name: "胭脂色", color: "#ce5e6c" },
    { id: "EA012", name: "", color: "#e8b7c2" },
    { id: "EA013", name: "", color: "#5eb4b2" },
    { id: "EA015", name: "", color: "#a3a8c6" },
    { id: "EA018", name: "", color: "#94ab9a" },
    { id: "EA021", name: "墨黑色", color: "#181B1D" },
    { id: "EA022", name: "", color: "#dae1ab" },
    { id: "EA023", name: "藕荷色", color: "#cba993" },
    { id: "EA028", name: "丁香色", color: "#cbbacc" },
    { id: "EA029", name: "天青色", color: "#62a1ac" },
    { id: "EA031", name: "", color: "#6673a4" },
    { id: "EA032", name: "黛青色", color: "#afd6ce" },
    { id: "EA033", name: "象牙色", color: "#cacac5" },
];

/** @type {Record<string, {id:string,name:string,color:string}>} */
export const allGlassColorMap = allColors.reduce((map, item) => {
    map[item.id] = item;
    return map;
}, {});

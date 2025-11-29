import { LensInfo} from "../types";

export const allLens: LensInfo[] = [
    {
        gid: "L0A14EDAAF4DD45D88D12D0528B75679A",
        coating: "超清碧玉膜",
        picUrlList:[ { filePath: "https://ft.letoy.tech/smart-glass-user-files%2Fdefault%2Fclips-type-3.png" } ],
        refractiveIndex: 1.60,
        abbe: 41,
        price: 880,
    },
    {
        gid: "LD5E3FBC173A84A3DA77829400563C7A0",
        coating: "藍玉防藍光",
        picUrlList:[ { filePath: "https://ft.letoy.tech/smart-glass-user-files%2Fdefault%2Fclips-type-4.png" } ],
        refractiveIndex: 1.60,
        abbe: 41,
        price: 1080,
    },
    {
        gid: "LE897D5EAA7FB41E3B0286094B86D401C",
        coating: "超清碧玉膜",
        picUrlList:[ { filePath: "https://ft.letoy.tech/smart-glass-user-files%2Fdefault%2Fclips-type-3.png" } ],
        refractiveIndex: 1.67,
        abbe: 32,
        price: 1480,
    },
    {
        gid: "LB054F55DEE0A44179D4D3BE6F6DDE3FA",
        coating: "藍玉防藍光",

        picUrlList:[ { filePath: "https://ft.letoy.tech/smart-glass-user-files%2Fdefault%2Fclips-type-4.png" } ],
        refractiveIndex: 1.67,
        abbe: 32,
        price: 1780,
    },
    {
        gid: "L52E72F7FF6004D0790874070B53AC5DE",
        coating: "超清碧玉膜",
        refractiveIndex: 1.74,
        picUrlList:[ { filePath: "https://ft.letoy.tech/smart-glass-user-files%2Fdefault%2Fclips-type-3.png" } ],
        abbe: 33,
        price: 2980,
    },
    {
        gid: "L063DFD2F9C2A4438B8722F8B6ADFB0AA",
        coating: "藍玉防藍光",
        picUrlList:[ { filePath: "https://ft.letoy.tech/smart-glass-user-files%2Fdefault%2Fclips-type-4.png" } ],
        refractiveIndex: 1.74,
        abbe: 33,
        price: 3380,
    },


];


export const allLensMap: Record<string, LensInfo> = allLens.reduce(
    (map, item) => {
        map[item.gid] = item;
        return map;
    },
    {} as Record<string, LensInfo>
);
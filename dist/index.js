"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readCanisterIds = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const network = process.env.DFX_NETWORK ?? "local";
const readCanisterIds = () => {
    const canisterIdsJsonFile = network === "ic"
        ? (0, path_1.join)(process.cwd(), "canister_ids.json")
        : (0, path_1.join)(process.cwd(), ".dfx", "local", "canister_ids.json");
    try {
        const config = JSON.parse((0, fs_1.readFileSync)(canisterIdsJsonFile, "utf-8"));
        return Object.entries(config).reduce((acc, current) => {
            const [canisterName, canisterDetails] = current;
            return {
                ...acc,
                [`${canisterName.toUpperCase()}_CANISTER_ID`]: canisterDetails[network],
            };
        }, {});
    }
    catch (e) {
        throw Error(`Could not get canister ID from ${canisterIdsJsonFile}: ${e}`);
    }
};
exports.readCanisterIds = readCanisterIds;

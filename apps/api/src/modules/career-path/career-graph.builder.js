"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CareerGraphBuilder = void 0;
const common_1 = require("@nestjs/common");
let CareerGraphBuilder = class CareerGraphBuilder {
    /**
     * Builds a career path graph from roles and their required skills.
     * Each node contains role info and possible next roles (by level/domain).
     */
    buildGraph(roles) {
        const graph = {};
        for (const role of roles) {
            // Find next roles by higher level in same domain
            role.nextRoles = roles
                .filter(r => r.domain === role.domain && r.level !== role.level && r.level > role.level)
                .map(r => r.roleId);
            graph[role.roleId] = role;
        }
        return graph;
    }
};
exports.CareerGraphBuilder = CareerGraphBuilder;
exports.CareerGraphBuilder = CareerGraphBuilder = __decorate([
    (0, common_1.Injectable)()
], CareerGraphBuilder);

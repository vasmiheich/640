"use strict";
(self["webpackChunkgosuslugi"] = self["webpackChunkgosuslugi"] || []).push([[976],{

/***/ 7359:
/*!***************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/side-panel/side-panel.component.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SidePanelComponent: () => (/* binding */ SidePanelComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);


let SidePanelComponent = /*#__PURE__*/(() => {
  class SidePanelComponent {
    static {
      this.ɵfac = function SidePanelComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || SidePanelComponent)();
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: SidePanelComponent,
        selectors: [["app-side-panel"]],
        decls: 4,
        vars: 0,
        consts: [[2, "text-align", "center"]],
        template: function SidePanelComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h1", 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "Side Panel");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p", 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "You opened the side panel!");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          }
        },
        dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule],
        styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
      });
    }
  }
  return SidePanelComponent;
})();

/***/ }),

/***/ 5976:
/*!************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/side-panel/side-panel.routes.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _side_panel_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./side-panel.component */ 7359);

const routes = [{
  path: '',
  pathMatch: 'full',
  component: _side_panel_component__WEBPACK_IMPORTED_MODULE_0__.SidePanelComponent
}];

/***/ })

}]);
//# sourceMappingURL=976.js.map
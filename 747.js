"use strict";
(self["webpackChunkgosuslugi"] = self["webpackChunkgosuslugi"] || []).push([[747],{

/***/ 1727:
/*!*******************************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/gosuslugi-required/gosuslugi-required.component.ts ***!
  \*******************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GosuslugiRequiredComponent: () => (/* binding */ GosuslugiRequiredComponent)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _app_shared_components_components_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app-shared/components/components.module */ 3568);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _shared_lib_src_lib_components_loading_shade_loading_shade_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../shared-lib/src/lib/components/loading-shade/loading-shade.component */ 9292);







function GosuslugiRequiredComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "app-loading-shade", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("isVisible", ctx_r0.waiting);
  }
}
function GosuslugiRequiredComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " \u0414\u043B\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0432\u043E\u0439\u0442\u0438 \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0413\u043E\u0441\u0443\u0441\u043B\u0443\u0433. \u0410\u0432\u0442\u043E\u0440\u0438\u0437\u0443\u0439\u0442\u0435\u0441\u044C \u0432 \u0413\u043E\u0441\u0443\u0441\u043B\u0443\u0433\u0430\u0445 \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "div", 6)(3, "a", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function GosuslugiRequiredComponent_Conditional_6_Template_a_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.onTryAgainClick());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4, "\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
let GosuslugiRequiredComponent = /*#__PURE__*/(() => {
  class GosuslugiRequiredComponent {
    constructor(router) {
      this.router = router;
      this.waiting = false;
      this.waiting = this.router.url.indexOf('waiting') !== -1;
    }
    onTryAgainClick() {
      var _this = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this.router.navigate(['gosuslugi-required/waiting']);
      })();
    }
    ngAfterViewInit() {
      var _this2 = this;
      if (this.waiting) {
        setTimeout(/*#__PURE__*/(0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
          yield _this2.router.navigate(['list']);
        }), 1000);
      }
    }
    static {
      this.ɵfac = function GosuslugiRequiredComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || GosuslugiRequiredComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
        type: GosuslugiRequiredComponent,
        selectors: [["app-gosuslugi-required"]],
        decls: 7,
        vars: 1,
        consts: [[1, "jasmine-ext-gosuslugi-required", "simple-error-page"], [1, "mat-mdc-card-content"], [1, "row"], [1, "col-md", "col-md-6", "offset-md-3", "simple-error-page-wrapper"], [3, "isVisible"], [1, "message"], [1, "button"], ["mat-flat-button", "", "color", "primary", 3, "click"]],
        template: function GosuslugiRequiredComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "mat-card")(2, "mat-card-content", 1)(3, "div", 2)(4, "div", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, GosuslugiRequiredComponent_Conditional_5_Template, 1, 1, "app-loading-shade", 4)(6, GosuslugiRequiredComponent_Conditional_6_Template, 5, 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()()();
          }
          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.waiting ? 5 : 6);
          }
        },
        dependencies: [_app_shared_components_components_module__WEBPACK_IMPORTED_MODULE_3__.ComponentsModule, _shared_lib_src_lib_components_loading_shade_loading_shade_component__WEBPACK_IMPORTED_MODULE_4__.LoadingShadeComponent, _angular_material_button__WEBPACK_IMPORTED_MODULE_5__.MatAnchor, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_6__.MatCardContent],
        styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
      });
    }
  }
  return GosuslugiRequiredComponent;
})();

/***/ }),

/***/ 3128:
/*!****************************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/gosuslugi-required/gosuslugi-required.routes.ts ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _gosuslugi_required_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./gosuslugi-required.component */ 1727);

const routes = [{
  path: '',
  pathMatch: 'full',
  component: _gosuslugi_required_component__WEBPACK_IMPORTED_MODULE_0__.GosuslugiRequiredComponent
}, {
  path: 'waiting',
  pathMatch: 'full',
  component: _gosuslugi_required_component__WEBPACK_IMPORTED_MODULE_0__.GosuslugiRequiredComponent
}];

/***/ })

}]);
//# sourceMappingURL=747.js.map
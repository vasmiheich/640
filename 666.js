"use strict";
(self["webpackChunkgosuslugi"] = self["webpackChunkgosuslugi"] || []).push([[666],{

/***/ 365:
/*!*************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/tab/tab.component.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TabComponent: () => (/* binding */ TabComponent)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/services/gosuslugi.service */ 1219);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);





function TabComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](0, " Wait, loading ... ");
  }
}
function TabComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](0, " Get Gosuslugi User info ");
  }
}
function TabComponent_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const cookie_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate2"]("", cookie_r1.name, " : ", cookie_r1.value, "");
  }
}
function TabComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](1, TabComponent_Conditional_7_For_2_Template, 2, 2, "p", null, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterTrackByIndex"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx_r1.cookies);
  }
}
let TabComponent = /*#__PURE__*/(() => {
  class TabComponent {
    constructor(gosuslugiService, changeDetectorRef) {
      this.gosuslugiService = gosuslugiService;
      this.changeDetectorRef = changeDetectorRef;
      this.cookies = [];
      this.isLoading = false;
    }
    onGetGosuslugiCookiesClick() {
      var _this = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        _this.cookies = yield chrome.cookies.getAll({
          domain: 'gosuslugi.ru'
        });
        // https://stackoverflow.com/questions/67965533/angular-template-doesnt-update-my-variable-when-it-changes
        _this.changeDetectorRef.markForCheck();
      })();
    }
    onGetGosuslugiUserInfoClick() {
      this.isLoading = true;
      const complete = () => {
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      };
      this.gosuslugiService.getUserData().subscribe({
        next: data => {
          alert(`${data.formattedName} <${data.email}>`);
          complete();
        },
        error: error => {
          alert(`${error.status} - ${error.message}`);
          complete();
        }
      });
    }
    static {
      this.ɵfac = function TabComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || TabComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_2__["default"]), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef));
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
        type: TabComponent,
        selectors: [["app-tab"]],
        decls: 8,
        vars: 3,
        consts: [["mat-flat-button", "", "color", "primary", 1, "btn-bg", 3, "click"], ["mat-flat-button", "", "color", "primary", 1, "btn-bg", 3, "click", "disabled"]],
        template: function TabComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "h5");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Tab");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "button", 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function TabComponent_Template_button_click_2_listener() {
              return ctx.onGetGosuslugiCookiesClick();
            });
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, " Get Gosuslugi Cookies\n");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "button", 1);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function TabComponent_Template_button_click_4_listener() {
              return ctx.onGetGosuslugiUserInfoClick();
            });
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, TabComponent_Conditional_5_Template, 1, 0)(6, TabComponent_Conditional_6_Template, 1, 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, TabComponent_Conditional_7_Template, 3, 0, "div");
          }
          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx.isLoading);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.isLoading ? 5 : 6);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.cookies.length ? 7 : -1);
          }
        },
        dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_4__.MatButton],
        styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
      });
    }
  }
  return TabComponent;
})();

/***/ }),

/***/ 666:
/*!**********************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/tab/tab.routes.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _tab_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tab.component */ 365);

const routes = [{
  path: '',
  pathMatch: 'full',
  component: _tab_component__WEBPACK_IMPORTED_MODULE_0__.TabComponent
}];

/***/ })

}]);
//# sourceMappingURL=666.js.map
"use strict";
(self["webpackChunkgosuslugi"] = self["webpackChunkgosuslugi"] || []).push([[128],{

/***/ 9687:
/*!***********************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/list-view-logs/list-view-logs.component.ts ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListViewLogsComponent: () => (/* binding */ ListViewLogsComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/material/dialog */ 2587);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _app_shared_utils_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/utils/constants */ 2774);






function ListViewLogsComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 2)(1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](3, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const record_r1 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind2"](3, 3, record_r1.ts, ctx_r1.JASMINE_DATE_TIME_FRACTIONS_FORMAT));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](record_r1.level);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](record_r1.message);
  }
}
let ListViewLogsComponent = /*#__PURE__*/(() => {
  class ListViewLogsComponent {
    constructor() {
      this.data = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MAT_DIALOG_DATA);
      this.JASMINE_DATE_TIME_FRACTIONS_FORMAT = _app_shared_utils_constants__WEBPACK_IMPORTED_MODULE_2__.JASMINE_DATE_TIME_FRACTIONS_FORMAT;
    }
    static {
      this.ɵfac = function ListViewLogsComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || ListViewLogsComponent)();
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: ListViewLogsComponent,
        selectors: [["app-list-view-logs"]],
        decls: 9,
        vars: 0,
        consts: [["mat-dialog-title", ""], [1, "jasmine-ext-list-view-logs"], [1, "row", "record-row"], ["mat-button", "", "mat-dialog-close", ""], [1, "col-md-2"], [1, "col-md-1"], [1, "col-md-9"]],
        template: function ListViewLogsComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2", 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1, "\u041B\u043E\u0433\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "mat-dialog-content")(3, "div", 1);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](4, ListViewLogsComponent_For_5_Template, 8, 6, "div", 2, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterTrackByIndex"]);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "mat-dialog-actions")(7, "button", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8, "\u0417\u0430\u043A\u0440\u044B\u0442\u044C");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          }
          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.data);
          }
        },
        dependencies: [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogContent, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogTitle, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogActions, _angular_material_button__WEBPACK_IMPORTED_MODULE_3__.MatButton, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogClose, _angular_common__WEBPACK_IMPORTED_MODULE_4__.DatePipe],
        styles: ["@import url(https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 900[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 100[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];1,900&display=swap)[_ngcontent-%COMP%];.jasmine-ext-list-view-logs[_ngcontent-%COMP%]   .record-row[_ngcontent-%COMP%] {\n  margin: 2px 0;\n}\n.jasmine-ext-list-view-logs[_ngcontent-%COMP%]   .record-row[_ngcontent-%COMP%]:hover {\n  background-color: #ecf2ff;\n}\n\n.mat-mdc-dialog-actions[_ngcontent-%COMP%] {\n  justify-content: end;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3Byb2plY3RzL2dvc3VzbHVnaS9hbmd1bGFyL3NyYy9hcHAvbW9kdWxlcy9saXN0LXZpZXctbG9ncy9saXN0LXZpZXctbG9ncy5jb21wb25lbnQuc2NzcyIsIndlYnBhY2s6Ly8uL2Fzc2V0cy9zY3NzL192YXJpYWJsZXMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHRTtFQUNFLGFBQUE7QUFESjtBQUdJO0VBQ0UseUJDK0NVO0FEaERoQjs7QUFNQTtFQUNFLG9CQUFBO0FBSEYiLCJzb3VyY2VzQ29udGVudCI6WyJAaW1wb3J0IFwidmFyaWFibGVzXCI7XG5cbi5qYXNtaW5lLWV4dC1saXN0LXZpZXctbG9ncyB7XG4gIC5yZWNvcmQtcm93IHtcbiAgICBtYXJnaW46IDJweCAwO1xuXG4gICAgJjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkbGlnaHQtcHJpbWFyeTtcbiAgICB9XG4gIH1cbn1cblxuLm1hdC1tZGMtZGlhbG9nLWFjdGlvbnMge1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGVuZDtcbn1cbiIsIi8vQGltcG9ydCB1cmwoXCJodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tL2NzczI/ZmFtaWx5PVBsdXMrSmFrYXJ0YStTYW5zOndnaHRAMzAwOzQwMDs1MDA7NjAwOzcwMDs4MDAmZGlzcGxheT1zd2FwXCIpO1xuXG5AaW1wb3J0IHVybCgnaHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1Sb2JvdG86aXRhbCx3Z2h0QDAsMTAwOzAsMzAwOzAsNDAwOzAsNTAwOzAsNzAwOzAsOTAwOzEsMTAwOzEsMzAwOzEsNDAwOzEsNTAwOzEsNzAwOzEsOTAwJmRpc3BsYXk9c3dhcCcpO1xuXG4vLyBmb250XG4kZm9udC1mYW1pbHk6IFJvYm90bywgSGVsdmV0aWNhIE5ldWUsIHNlcmlmO1xuXG5cbi8vIGxpZ2h0IGNvbG9yIHZhcmlhYmxlXG4kc2lkZWJhcmJnOiB3aGl0ZTtcbiRiYWNrZ3JvdW5kOiB3aGl0ZTtcbiRjYXJkYmc6IHdoaXRlO1xuJHRvb2xiYXI6IHdoaXRlO1xuJGNhcmRzaGFkb3c6IHJnYigxNDUgMTU4IDE3MSAvIDMwJSkgMHB4IDBweCAycHggMHB4LCByZ2IoMTQ1IDE1OCAxNzEgLyAxMiUpIDBweCAxMnB4IDI0cHggLTRweDtcbiRob3ZlckJnQ29sb3I6ICNmNmY5ZmM7XG5cbi8vIERhcmsgY29sb3IgdmFyaWFibGVcbiRkYXJrc2lkZWJhcmJnOiAjMmEzNDQ3O1xuJGRhcmtiYWNrZ3JvdW5kOiAjMmEzNDQ3O1xuJGRhcmtjYXJkYmc6ICMyYTM0NDc7XG4kZGFya3Rvb2xiYXI6ICMyYTM0NDc7XG4kZGFya2NhcmRzaGFkb3c6IHJnYmEoMTQ1LCAxNTgsIDE3MSwgMC4zKSAwcHggMHB4IDJweCAwcHgsIHJnYmEoMTQ1LCAxNTgsIDE3MSwgMC4wMikgMHB4IDEycHggMjRweCAtNHB4O1xuJGRhcmtib3JkZXJDb2xvcjogIzMzM2Y1NTtcbiRkYXJrZm9ybWJvcmRlckNvbG9yOiAjNDY1NjcwO1xuJGRhcmtob3ZlcmJnY29sb3I6ICMzMzNmNTU7XG4kZGFya3RoZW1lbGlnaHRwcmltYXJ5OiAjMjUzNjYyO1xuJGRhcmt0aGVtZWxpZ2h0YWNjZW50OiAjMUM0NTVEO1xuJGRhcmt0aGVtZWxpZ2h0d2FybmluZzogIzREM0EyQTtcbiRkYXJrdGhlbWVsaWdodGVycm9yOiAjNEIzMTNEO1xuJGRhcmt0aGVtZWxpZ2h0c3VjY2VzczogIzFCM0M0ODtcblxuLy8gU2lkZW5hdlxuJHNpZGVuYXYtZGVza3RvcDogMTcwcHggIWRlZmF1bHQ7XG4kc2lkZW5hdi1taW5pOiA4MHB4ICFkZWZhdWx0O1xuJGhlYWRlci1oZWlnaHQ6IDYwcHggIWRlZmF1bHQ7XG5cblxuLy9Cb3JkZXJDb2xvclxuJGJvcmRlckNvbG9yOiAjZTVlYWVmO1xuJGJvcmRlcmZvcm1Db2xvcjogI2RmZTVlZjtcblxuLy8gY3VzdG9tXG4kcHJpbWFyeTogIzYzNUJGRjtcbiRhY2NlbnQ6ICMyNzg0YjY7XG4kd2FybmluZzogI2ZmYWUxZjtcbiRlcnJvcjogI2ZhODk2YjtcbiRzdWNjZXNzOiAjMTNkZWI5O1xuJHRvZ2dsZS1ncmVlbjogIzRjYWY1MDtcbiR3aGl0ZTogI2ZmZmZmZjtcblxuJGxpZ2h0OiAjZjJmNmZhO1xuXG4kZ3JheS0xMDA6ICAjN2M4ZmFjO1xuXG4kbGlnaHQtcHJpbWFyeTogI2VjZjJmZjtcbiRsaWdodC1hY2NlbnQ6ICNlOGY3ZmY7XG4kbGlnaHQtd2FybmluZzogI2ZlZjVlNTtcbiRsaWdodC1lcnJvcjogI2ZkZWRlODtcbiRsaWdodC1zdWNjZXNzOiAjZTZmZmZhO1xuXG4vLyBsYXlvdXRcbiRib3hlZFdpZHRoOiAzMDAwcHg7XG5cbiRib3JkZXItcmFkaXVzOiA3cHg7XG5cbi8vIHRleHQgY29sb3JcbiR0ZXh0UHJpbWFyeTogIzJhMzU0NztcbiR0ZXh0U2Vjb25kYXJ5OiAjNjY2O1xuJHRleHRUZXJ0aWFyeTogIzMzMztcblxuLy8gYWRkaXRpb25hbCBjb2xvcnMgZm9yIGNvbXBvbmVudHNcbiRsaWdodEVycm9yQmc6ICNmZmVkZWY7XG4kbGlnaHRCb3JkZXI6ICNmMGYwZjA7XG4kbGlnaHRHcmF5OiAjZjVmNWY1O1xuJGxpZ2h0R3JheUhvdmVyOiAjZjlmOWY5O1xuJG1lZGl1bUdyYXk6ICNkZGQ7XG4kbGlnaHRNZWRpdW1HcmF5OiAjZWVlO1xuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
      });
    }
  }
  return ListViewLogsComponent;
})();

/***/ }),

/***/ 5119:
/*!***************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/list/list.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ListComponent: () => (/* binding */ ListComponent)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _app_shared_services_snack_bar_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @app-shared/services/snack-bar.service */ 4113);
/* harmony import */ var _app_shared_components_components_module__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @app-shared/components/components.module */ 3568);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _app_shared_pipes_cents_to_decimal_money_pipe__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @app-shared/pipes/cents-to-decimal-money.pipe */ 6489);
/* harmony import */ var _app_shared_utils_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app-shared/utils/constants */ 2774);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/material/toolbar */ 9552);
/* harmony import */ var _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @app-shared/interfaces/constants */ 3387);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 6196);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ 2587);
/* harmony import */ var _list_view_logs_list_view_logs_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../list-view-logs/list-view-logs.component */ 9687);
/* harmony import */ var _app_shared_utils_date__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @app-shared/utils/date */ 2579);
/* harmony import */ var _app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @app-shared/services/gosuslugi.service */ 1219);
/* harmony import */ var _app_shared_utils_async__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @app-shared/utils/async */ 3451);
/* harmony import */ var _app_shared_chrome_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @app-shared/chrome/constants */ 6635);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _app_shared_utils_file__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @app-shared/utils/file */ 7529);
/* harmony import */ var _app_shared_interfaces_gosuslugi_constants__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @app-shared/interfaces/gosuslugi/constants */ 3376);
/* harmony import */ var _list_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./list.constants */ 8997);
/* harmony import */ var _app_shared_executive_doc_executive_doc_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @app-shared/executive-doc/executive-doc.service */ 3575);
/* harmony import */ var _app_shared_debtor_debtor_service__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @app-shared/debtor/debtor.service */ 841);
/* harmony import */ var _app_shared_services_local_storage_service__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @app-shared/services/local-storage.service */ 3644);
/* harmony import */ var _app_shared_fssp_response_fssp_response_service__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @app-shared/fssp-response/fssp-response.service */ 5945);
/* harmony import */ var _shared_lib_src_lib_components_loading_shade_loading_shade_component__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../../shared-lib/src/lib/components/loading-shade/loading-shade.component */ 9292);




























const _c0 = () => ({
  "row": true,
  "gosuslugi-table-row": true
});
function ListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" \u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442 \u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0441\u044F. \u0421\u043A\u0430\u0447\u0430\u043D\u043E ", ctx_r0.downloadedExcelSize || "0", ". ");
  }
}
function ListComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0, " \u0412\u044B\u0433\u0440\u0443\u0437\u0438\u0442\u044C excel ");
  }
}
function ListComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ListComponent_Conditional_9_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r0.onViewLogsClick());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043B\u043E\u0433\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ListComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0, " \u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442\u0441\u044F \u043F\u0430\u0440\u0441\u0438\u043D\u0433 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u043E\u0442 \u0424\u0421\u0421\u041F ");
  }
}
function ListComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0, " \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043F\u0430\u0440\u0441\u0438\u043D\u0433 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u043E\u0442 \u0424\u0421\u0421\u041F ");
  }
}
function ListComponent_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r0.nextDocumentProcessAfterInterval, " ");
  }
}
function ListComponent_Conditional_23_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0, " 0 \u0441\u0435\u043A\u0443\u043D\u0434 ");
  }
}
function ListComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0, " \u041E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438 \u0447\u0435\u0440\u0435\u0437 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, ListComponent_Conditional_23_Conditional_1_Template, 1, 1)(2, ListComponent_Conditional_23_Conditional_2_Template, 1, 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.nextDocumentProcessAfterInterval ? 1 : 2);
  }
}
function ListComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](0, " \u0414\u043B\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \"\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443\" ");
  }
}
function ListComponent_Conditional_27_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "\u0412 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ListComponent_Conditional_27_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "\u0412 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u0430.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ListComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, ListComponent_Conditional_27_Conditional_0_Template, 2, 0, "h3")(1, ListComponent_Conditional_27_Conditional_1_Template, 2, 0, "h3");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r0.isSendingRequestToFssp ? 0 : 1);
  }
}
function ListComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "\u0412 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u043F\u043B\u0430\u0433\u0438\u043D \u043D\u0435 \u0437\u0430\u043F\u0443\u0449\u0435\u043D.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ListComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "\u0412 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u043E\u0442 \u0424\u0421\u0421\u041F.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ListComponent_For_60_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 11)(1, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](9, "centsToDecimalMoney");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](12, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](15, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](20, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const document_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](25, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.executive_doc_id);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.city_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.company_name);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](9, 13, document_r3.main_debt, true));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](12, 16, document_r3.receipt_date, ctx_r0.JASMINE_DATE_FORMAT));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](15, 19, document_r3.debt_start_date, ctx_r0.JASMINE_DATE_FORMAT));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.responsible_specialist);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](20, 22, document_r3.prosecution_date, ctx_r0.JASMINE_DATE_FORMAT));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.executive_proc_state);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.production_num);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.text_for_question);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](document_r3.recomendation_type_name);
  }
}
function ListComponent_Conditional_61_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 12)(1, "div", 14)(2, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "\u041D\u0435\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0434\u043B\u044F \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0438.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
}
let ListComponent = /*#__PURE__*/(() => {
  class ListComponent {
    constructor(executiveDocService, snackBarService, changeDetectorRef, gosuslugiService, debtorService, localStorageService, fsspResponsesService) {
      this.executiveDocService = executiveDocService;
      this.snackBarService = snackBarService;
      this.changeDetectorRef = changeDetectorRef;
      this.gosuslugiService = gosuslugiService;
      this.debtorService = debtorService;
      this.localStorageService = localStorageService;
      this.fsspResponsesService = fsspResponsesService;
      this.gosuslugiFsspFormUrl = 'https://www.gosuslugi.ru/600367/1/form';
      this.dialog = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.inject)(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__.MatDialog);
      this.isLoading = false;
      this.isProcessing = false;
      this.isSendingRequestToFssp = false;
      this.isExportingToExcel = false;
      this.isParsingFsspResponses = false;
      this.downloadedExcelSize = '';
      this.lastProcessingLog = [];
      this.documents = [];
      this.documentsTotal = 0;
      this.processedTodayDocumentsNum = 0;
      this.failedTodayDocumentsNum = 0;
      this.nextDocumentProcessAfterInterval = '';
      this.JASMINE_DATE_FORMAT = _app_shared_utils_constants__WEBPACK_IMPORTED_MODULE_5__.JASMINE_DATE_FORMAT;
    }
    ngOnInit() {
      var _this = this;
      console.info('list component initialized');
      this.getDocuments();
      this.keepAliveTimerSubscription = (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.timer)(_list_constants__WEBPACK_IMPORTED_MODULE_2__.KEEP_ALIVE_INTERVAL_MS, _list_constants__WEBPACK_IMPORTED_MODULE_2__.KEEP_ALIVE_INTERVAL_MS).subscribe(() => {
        console.info('keep alive tick');
        this.executiveDocService.findExecutiveDocs(1, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listPageSize, undefined, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listConfirmedFilters).subscribe();
        this.gosuslugiService.getUserData().subscribe();
        this.changeDetectorRef.markForCheck();
      });
      this.parseFsspResponsesTimerSubscription = (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.timer)(0, _list_constants__WEBPACK_IMPORTED_MODULE_2__.PARSE_FSSP_RESPONSES_INTERVAL_MS).subscribe(/*#__PURE__*/(0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _this.onStartParsingFsspResponses();
      }));
    }
    ngOnDestroy() {
      console.info('list component is being destroyed');
      // Unsubscribe from the timer when the component is destroyed
      if (this.keepAliveTimerSubscription) {
        this.keepAliveTimerSubscription.unsubscribe();
      }
      if (this.parseFsspResponsesTimerSubscription) {
        this.parseFsspResponsesTimerSubscription.unsubscribe();
      }
    }
    checkHandler() {
      console.info('handling check interval');
      const now = new Date();
      const lastDocumentProcessedAtTs = this.localStorageService.getItem(_list_constants__WEBPACK_IMPORTED_MODULE_2__.LAST_RPOCESSED_TS_LS_KEY) || null;
      this.lastDocumentProcessedAt = lastDocumentProcessedAtTs ? new Date(lastDocumentProcessedAtTs) : null;
      if (this.lastDocumentProcessedAt > now) {
        this.lastDocumentProcessedAt = null;
      }
      console.info('last processed at', this.lastDocumentProcessedAt);
      const nextProcessingInMs = this.lastDocumentProcessedAt ? this.lastDocumentProcessedAt.getTime() + _list_constants__WEBPACK_IMPORTED_MODULE_2__.DOCUMENT_PROCESS_INTERVAL_MS : null;
      this.nextDocumentProcessAfterInterval = this.lastDocumentProcessedAt && nextProcessingInMs > now.getTime() ? (0,_app_shared_utils_date__WEBPACK_IMPORTED_MODULE_7__.formatInterval)(nextProcessingInMs - now.getTime()) : '';
      console.info('next document processing interval', nextProcessingInMs || 'now');
      this.changeDetectorRef.markForCheck();
    }
    getDocuments(setIsLoading = true) {
      if (setIsLoading) {
        this.isLoading = true;
      }
      return new Promise((resolve, reject) => {
        console.info('getting documents with filter', JSON.stringify(_list_constants__WEBPACK_IMPORTED_MODULE_2__.listConfirmedFilters));
        this.executiveDocService.findExecutiveDocs(1, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listPageSize, undefined, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listConfirmedFilters).subscribe({
          next: data => {
            console.info(`got ${data.total} documents total`);
            this.documents = data.data;
            this.documentsTotal = data.total;
            if (setIsLoading) {
              this.isLoading = false;
            }
            this.changeDetectorRef.markForCheck();
            this.getProcessedTodayDocumentsNum();
            this.getFailedTodayDocumentsNum();
            resolve(this.documents);
          },
          error: error => {
            if (setIsLoading) {
              this.isLoading = false;
            }
            console.error(error);
            this.changeDetectorRef.markForCheck();
            reject(error);
          }
        });
      });
    }
    getLastCreatedGosuslugiId() {
      var _this2 = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        console.info('getting last created gosuslugi id');
        const feed = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this2.gosuslugiService.getFeed());
        const extId = feed.items[0]?.extId;
        const extIdNum = parseInt(extId, 10);
        if (!extIdNum || `${extIdNum}` !== extId) {
          throw new Error(`External ID ${extId} is invalid or not found.`);
        }
        return extId;
      })();
    }
    getProcessedTodayDocumentsNum() {
      console.info('getting processed today documents number');
      this.executiveDocService.findExecutiveDocs(1, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listPageSize, undefined, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listProcessedTodayFilters).subscribe({
        next: data => {
          console.info(`got ${data.total} processed today documents number`);
          this.processedTodayDocumentsNum = data.total;
          this.changeDetectorRef.markForCheck();
        },
        error: error => {
          console.error(error);
        }
      });
    }
    getFailedTodayDocumentsNum() {
      console.info('getting failed today documents number');
      this.executiveDocService.findExecutiveDocs(1, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listPageSize, undefined, _list_constants__WEBPACK_IMPORTED_MODULE_2__.listFailedTodayFilters).subscribe({
        next: data => {
          console.info(`got ${data.total} failed today documents number`);
          this.failedTodayDocumentsNum = data.total;
          this.changeDetectorRef.markForCheck();
        },
        error: error => {
          console.error(error);
        }
      });
    }
    getDocumentLogMarker(document) {
      return `${document.executive_doc_id}-${document.debitor_id}`;
    }
    getNextDocumentToProcess() {
      var _this3 = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        console.info('getting next document to process');
        yield _this3.getDocuments(false);
        if (_this3.documents.length === 0) {
          console.info('no document to process');
          _this3.isProcessing = false;
          _this3.changeDetectorRef.markForCheck();
          return null;
        }
        console.info(`next document to process ${_this3.getDocumentLogMarker(_this3.documents[0])}`);
        return _this3.documents[0];
      })();
    }
    processNextDocument() {
      var _this4 = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        if (!(yield _this4.getNextDocumentToProcess())) {
          return;
        }
        let document = null;
        do {
          _this4.checkHandler();
          if (_this4.nextDocumentProcessAfterInterval) {
            yield (0,_app_shared_utils_async__WEBPACK_IMPORTED_MODULE_9__.sleepAsync)(_list_constants__WEBPACK_IMPORTED_MODULE_2__.CHECK_INTERVAL_MS);
          }
        } while (_this4.nextDocumentProcessAfterInterval);
        document = yield _this4.getNextDocumentToProcess();
        if (!document) {
          return;
        }
        yield _this4.editRecommendationStatus(document, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_10__.RECOMMENDATION_STATUS_ID_PROCESSING);
        _this4.isSendingRequestToFssp = true;
        _this4.changeDetectorRef.markForCheck();
        const that = _this4;
        chrome.runtime.onMessage.addListener(/*#__PURE__*/function () {
          var _messageListener = (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (request) {
            console.info(`received message ${JSON.stringify(request)}`);
            if (request.type !== _app_shared_chrome_constants__WEBPACK_IMPORTED_MODULE_11__.jasmineFsspResultMessageType) {
              console.error(`received ${request.type} message which is unexpected`);
              return;
            }
            chrome.runtime.onMessage.removeListener(messageListener);
            if (request.tabId) {
              yield chrome.tabs.remove(request.tabId);
            }
            try {
              if (!request.success) {
                throw new Error(request.error || `Failed to process the document ${document.executive_doc_id}`);
              }
              that.localStorageService.setItem(_list_constants__WEBPACK_IMPORTED_MODULE_2__.LAST_RPOCESSED_TS_LS_KEY, new Date().getTime());
              console.info('set last processed docuemnt time to current time');
              yield that.editRecommendationStatus(document, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_10__.RECOMMENDATION_STATUS_ID_PROCESSED, yield that.getLastCreatedGosuslugiId());
              console.info(`successfully processed document ${that.getDocumentLogMarker(document)}`);
              that.addLog(document, `Статус рекомендации для документа с ID ПИРа ${document.executive_doc_id} изменён на Отработано.`);
              const msg = `Успешно обработан документ с ID ПИРа ${document.executive_doc_id} в Госуслугах.`;
              that.snackBarService.success(msg);
              that.addLog(document, msg);
            } catch (error) {
              console.error(`failed to process the document ${that.getDocumentLogMarker(document)}`);
              console.error(error);
              const msg = `Неудачная обработка документа с ID ПИРа ${document.executive_doc_id}: ${typeof error === 'string' ? error : error.message}`;
              that.snackBarService.error(msg);
              that.addLog(document, msg, 'error');
              yield that.editRecommendationStatus(document, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_10__.RECOMMENDATION_STATUS_ID_PROCESSING_FAILED);
              that.addLog(document, `Статус рекомендации для документа с ID ПИРа ${document.executive_doc_id} изменён на Ошибка Отработки.`);
            } finally {
              that.isSendingRequestToFssp = false;
              yield that.getDocuments(false);
              that.changeDetectorRef.markForCheck();
              that.processNextDocument();
            }
          });
          function messageListener(_x) {
            return _messageListener.apply(this, arguments);
          }
          return messageListener;
        }());
        console.info(`opening ${_this4.gosuslugiFsspFormUrl} in new tab`);
        chrome.tabs.create({
          url: _this4.gosuslugiFsspFormUrl
        }, function (tab) {
          chrome.tabs.onUpdated.addListener(/*#__PURE__*/function () {
            var _listener = (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (tabId, changeInfo) {
              if (tabId === tab.id && changeInfo.status === 'complete') {
                chrome.tabs.onUpdated.removeListener(listener); // Remove listener to prevent multiple injections
                const scriptingParams = {
                  target: {
                    tabId: tab.id
                  }
                };
                const jasmineFsspProcessData = {
                  documentNumber: document.production_num,
                  applicationText: document.text_for_question,
                  isRealProcessing: !(0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.isDevMode)(),
                  tabId: tab.id
                };
                console.info(`going to execute the content script with input parameters ${JSON.stringify(jasmineFsspProcessData)}`);
                yield chrome.scripting.executeScript({
                  ...scriptingParams,
                  func: (...args) => localStorage.setItem(args[1], JSON.stringify(args[0])),
                  args: [jasmineFsspProcessData, _app_shared_chrome_constants__WEBPACK_IMPORTED_MODULE_11__.jasmineFsspProcessDataStorageKey]
                });
                yield chrome.scripting.executeScript({
                  ...scriptingParams,
                  files: ['fsspProcessPage.js']
                });
              }
            });
            function listener(_x2, _x3) {
              return _listener.apply(this, arguments);
            }
            return listener;
          }());
        });
      })();
    }
    onStartProcessingClick() {
      var _this5 = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        console.info('clicked "start processing" button');
        if (_this5.documents.length === 0) {
          return;
        }
        _this5.isProcessing = true;
        _this5.lastProcessingLog = [];
        yield _this5.processNextDocument();
      })();
    }
    onViewLogsClick() {
      console.info('clicked "view logs" button');
      this.dialog.open(_list_view_logs_list_view_logs_component__WEBPACK_IMPORTED_MODULE_1__.ListViewLogsComponent, {
        data: this.lastProcessingLog,
        maxWidth: '90vw',
        maxHeight: '90vh',
        width: '100%'
      });
    }
    onExportToExcelClick() {
      this.isExportingToExcel = true;
      this.downloadedExcelSize = '';
      console.info('clicked "export to excel" button');
      this.executiveDocService.exportToExcelGosuslugi('', _list_constants__WEBPACK_IMPORTED_MODULE_2__.exportToExcelFilters).subscribe(event => {
        switch (event.type) {
          case _angular_common_http__WEBPACK_IMPORTED_MODULE_12__.HttpEventType.Response:
            this.isExportingToExcel = false;
            this.changeDetectorRef.markForCheck();
            if (event.ok) {
              const result = (0,_app_shared_utils_file__WEBPACK_IMPORTED_MODULE_13__.downloadFile)(event.body, _app_shared_utils_file__WEBPACK_IMPORTED_MODULE_13__.CONTENT_TYPE_XLSX);
              if (typeof result === 'string') {
                this.snackBarService.error(result);
              }
            } else {
              console.error(event);
            }
            break;
          case _angular_common_http__WEBPACK_IMPORTED_MODULE_12__.HttpEventType.DownloadProgress:
            this.downloadedExcelSize = (0,_app_shared_utils_file__WEBPACK_IMPORTED_MODULE_13__.humanFileSize)(event.loaded);
            this.changeDetectorRef.markForCheck();
            break;
        }
      });
    }
    onStartParsingFsspResponses() {
      var _this6 = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        _this6.isParsingFsspResponses = true;
        _this6.changeDetectorRef.markForCheck();
        console.info('going to start processing of fssp responses');
        try {
          const fsspActions = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this6.fsspResponsesService.getFilteredFsspResponses(1, 1000, '', _list_constants__WEBPACK_IMPORTED_MODULE_2__.fsspResponsesFilter));
          console.info(`got ${fsspActions.total} fssp responses with filter ${JSON.stringify(_list_constants__WEBPACK_IMPORTED_MODULE_2__.fsspResponsesFilter)}`);
          for (const fsspAction of fsspActions.data.filter(x => !!x.fssp_gosuslugi_id)) {
            try {
              const feed = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this6.gosuslugiService.getFeed(fsspAction.fssp_gosuslugi_id));
              const feedItem = feed.items.find(x => x.extId === fsspAction.fssp_gosuslugi_id);
              if (feedItem) {
                console.info(`found feed item for gosuslugi id ${fsspAction.fssp_gosuslugi_id}: ${JSON.stringify(feedItem)}`);
                const feedItemExt = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this6.gosuslugiService.getFeedItem(feedItem.id));
                console.info(`feed item detailed for gosuslugi id ${fsspAction.fssp_gosuslugi_id}: ${JSON.stringify(feedItemExt)}`);
                if (feedItemExt?.status === _app_shared_interfaces_gosuslugi_constants__WEBPACK_IMPORTED_MODULE_14__.FEED_ITEM_STATUS_EXECUTED) {
                  const file = feedItemExt.detail?.order?.orderResponseFiles.find(x => x.mimeType === _app_shared_utils_file__WEBPACK_IMPORTED_MODULE_13__.CONTENT_TYPE_PDF);
                  if (file) {
                    console.info(`found file ${JSON.stringify(file)}, going to download it`);
                    const blob = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this6.gosuslugiService.downloadFeedItemFile(file));
                    console.info(`going to upload it for fssp action ${fsspAction.fssp_action_id}`);
                    yield (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this6.fsspResponsesService.uploadDocument(fsspAction.fssp_action_id, blob, file.fileName, new Date(feedItemExt.date)));
                  }
                }
              }
            } catch (e) {
              console.error(`failed to process fssp action ${fsspAction.fssp_action_id}`);
              console.error(e);
              _this6.snackBarService.errorAutoHide(`Неудачный парсинг заявления ${fsspAction.fssp_gosuslugi_id}`);
            }
          }
        } catch (error) {
          console.error('failed to process fssp actions');
          console.error(error);
          _this6.snackBarService.errorAutoHide(`Ошибка парсинга ответов от ФССП.`);
        } finally {
          _this6.isParsingFsspResponses = false;
          _this6.changeDetectorRef.markForCheck();
        }
      })();
    }
    editRecommendationStatus(document, recommendationStatusId, gosuslugiId = undefined) {
      var _this7 = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        console.info(`going to edit status of document ${_this7.getDocumentLogMarker(document)} from ${document.recomendation_status_id} to ${recommendationStatusId}, gosuslugi id: ${gosuslugiId || 'not specified'}`);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__.firstValueFrom)(_this7.debtorService.editRecommendationStatus(document.debitor_id, recommendationStatusId, document.version_id, gosuslugiId));
      })();
    }
    addLog(document, message, level = 'info') {
      this.lastProcessingLog.push({
        message,
        level,
        ts: new Date(),
        executiveDocId: document.executive_doc_id
      });
    }
    static {
      this.ɵfac = function ListComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || ListComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_app_shared_executive_doc_executive_doc_service__WEBPACK_IMPORTED_MODULE_15__.ExecutiveDocService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_app_shared_services_snack_bar_service__WEBPACK_IMPORTED_MODULE_16__["default"]), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_17__["default"]), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_app_shared_debtor_debtor_service__WEBPACK_IMPORTED_MODULE_18__.DebtorService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_app_shared_services_local_storage_service__WEBPACK_IMPORTED_MODULE_19__.LocalStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_app_shared_fssp_response_fssp_response_service__WEBPACK_IMPORTED_MODULE_20__.FsspResponseService));
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
        type: ListComponent,
        selectors: [["app-list"]],
        decls: 62,
        vars: 16,
        consts: [[1, "jasmine-ext-list"], [1, "mat-mdc-card-content"], ["mat-flat-button", "", "color", "primary", 1, "btn-bg", 3, "click", "disabled"], ["mat-stroked-button", "", "color", "primary", 1, "btn-bg", 3, "click", "disabled"], ["mat-stroked-button", "", 1, "btn-bg"], [3, "isVisible"], [1, "gosuslugi-queue-wrapper", "row"], [1, "col-md-4"], [1, "gosuslugi-table-wrapper"], [1, "row", "gosuslugi-table-header"], [1, "col-md-1"], [3, "ngClass"], [1, "row", "gosuslugi-table-row"], ["mat-stroked-button", "", 1, "btn-bg", 3, "click"], [1, "col-md-12"]],
        template: function ListComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "mat-card")(2, "mat-card-content", 1)(3, "mat-toolbar")(4, "button", 2);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ListComponent_Template_button_click_4_listener() {
              return ctx.onStartProcessingClick();
            });
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, " \u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 ");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "button", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ListComponent_Template_button_click_6_listener() {
              return ctx.onExportToExcelClick();
            });
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](7, ListComponent_Conditional_7_Template, 1, 1)(8, ListComponent_Conditional_8_Template, 1, 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, ListComponent_Conditional_9_Template, 2, 0, "button", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "button", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ListComponent_Template_button_click_10_listener() {
              return ctx.onStartParsingFsspResponses();
            });
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](11, ListComponent_Conditional_11_Template, 1, 0)(12, ListComponent_Conditional_12_Template, 1, 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](13, "app-loading-shade", 5);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "div", 6)(15, "div", 7)(16, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "div", 7)(19, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](20);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "div", 7)(22, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](23, ListComponent_Conditional_23_Template, 3, 1)(24, ListComponent_Conditional_24_Template, 1, 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "div", 6)(26, "div", 7);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](27, ListComponent_Conditional_27_Template, 2, 1)(28, ListComponent_Conditional_28_Template, 2, 0, "h3")(29, ListComponent_Conditional_29_Template, 2, 0, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "div", 7)(31, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](32);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "div", 8)(34, "div", 9)(35, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](36, "ID \u041F\u0418\u0420\u0430");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](37, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](38, "\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](39, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](40, "\u041D\u043E\u043C\u0435\u0440 \u041B\u0421");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](41, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](42, "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0434\u043E\u043B\u0433");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](43, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](44, "\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F \u0418\u0414");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](45, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](46, "\u041D\u0430\u0447\u0430\u043B\u043E \u043F\u0435\u0440\u0438\u043E\u0434\u0430 \u0437\u0430\u0434\u043E\u043B\u0436\u0435\u043D\u043D\u043E\u0441\u0442\u0438");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](47, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](48, "\u0421\u043F\u0435\u0446\u0438\u0430\u043B\u0438\u0441\u0442 \u041E\u0420\u0418\u041F (\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439)");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](49, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](50, "\u0414\u0430\u0442\u0430 \u0432\u043E\u0437\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0418\u041F");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](51, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](52, "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](53, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](54, "\u041D\u043E\u043C\u0435\u0440 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0430");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](55, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](56, "\u0417\u0430\u043F\u0440\u043E\u0441");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](57, "div", 10);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](58, "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u044F");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeaterCreate"](59, ListComponent_For_60_Template, 29, 26, "div", 11, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeaterTrackByIndex"]);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](61, ListComponent_Conditional_61_Template, 4, 0, "div", 12);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
          }
          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.nextDocumentProcessAfterInterval || ctx.documents.length < 1 || ctx.isLoading || ctx.isProcessing);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassMap"]("m-l-8 export-import-excel-documents-btn " + (ctx.isExportingToExcel ? "processing" : ""));
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.documents.length < 1 && ctx.processedTodayDocumentsNum + ctx.failedTodayDocumentsNum < 1 || ctx.isExportingToExcel);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.isExportingToExcel ? 7 : 8);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.lastProcessingLog.length ? 9 : -1);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.isParsingFsspResponses);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.isParsingFsspResponses ? 11 : 12);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("isVisible", ctx.isLoading);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439 \u0432 \u043E\u0447\u0435\u0440\u0435\u0434\u0438: ", ctx.documents.length, "");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043D\u044B\u0445 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F: ", ctx.processedTodayDocumentsNum, "");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.isProcessing ? 23 : 24);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.isProcessing ? 27 : 28);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.isParsingFsspResponses ? 29 : -1);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043E\u0448\u0438\u0431\u043E\u043A \u043F\u0440\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0437\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F: ", ctx.failedTodayDocumentsNum, "");
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](27);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeater"](ctx.documents);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.documents.length < 1 ? 61 : -1);
          }
        },
        dependencies: [_angular_material_card__WEBPACK_IMPORTED_MODULE_21__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_21__.MatCardContent, _app_shared_components_components_module__WEBPACK_IMPORTED_MODULE_22__.ComponentsModule, _shared_lib_src_lib_components_loading_shade_loading_shade_component__WEBPACK_IMPORTED_MODULE_23__.LoadingShadeComponent, _app_shared_pipes_cents_to_decimal_money_pipe__WEBPACK_IMPORTED_MODULE_24__["default"], _angular_common__WEBPACK_IMPORTED_MODULE_25__.DatePipe, _angular_material_button__WEBPACK_IMPORTED_MODULE_26__.MatButton, _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_27__.MatToolbar, _angular_common__WEBPACK_IMPORTED_MODULE_25__.NgClass],
        styles: ["@import url(https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 900[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 100[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];1,900&display=swap)[_ngcontent-%COMP%];.export-import-excel-documents-btn.processing[_ngcontent-%COMP%] {\n  color: black;\n}\n\n.jasmine-ext-list[_ngcontent-%COMP%]   .mat-toolbar[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-right: 16px;\n}\n.jasmine-ext-list[_ngcontent-%COMP%]   .gosuslugi-table-wrapper[_ngcontent-%COMP%] {\n  display: none;\n}\n.jasmine-ext-list[_ngcontent-%COMP%]   .gosuslugi-table-wrapper[_ngcontent-%COMP%]   .gosuslugi-table-header[_ngcontent-%COMP%] {\n  font-weight: bold;\n  margin: 16px 0;\n}\n.jasmine-ext-list[_ngcontent-%COMP%]   .gosuslugi-table-wrapper[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  padding: 8px 0;\n  align-items: center;\n}\n.jasmine-ext-list[_ngcontent-%COMP%]   .gosuslugi-table-wrapper[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  word-break: break-word;\n}\n.jasmine-ext-list[_ngcontent-%COMP%]   .gosuslugi-table-wrapper[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%]:hover {\n  background-color: #ecf2ff;\n}\n.jasmine-ext-list[_ngcontent-%COMP%]   .gosuslugi-table-wrapper[_ngcontent-%COMP%]   .gosuslugi-table-row.processed[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3Byb2plY3RzL2dvc3VzbHVnaS9hbmd1bGFyL3NyYy9hcHAvbW9kdWxlcy9saXN0L2xpc3QuY29tcG9uZW50LnNjc3MiLCJ3ZWJwYWNrOi8vLi9hc3NldHMvc2Nzcy9oZWxwZXJzL190YWJsZXMuc2NzcyIsIndlYnBhY2s6Ly8uL2Fzc2V0cy9zY3NzL192YXJpYWJsZXMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHRTtFQUNFLFlBQUE7QUFESjs7QUFPSTtFQUNFLGtCQUFBO0FBSk47QUFRRTtFQUNFLGFBQUE7QUFOSjtBQ1BFO0VBQ0UsaUJBQUE7RUFDQSxjQUFBO0FEU0o7QUNORTtFQUNFLGFBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7QURRSjtBQ05JO0VBQ0Usc0JBQUE7QURRTjtBQ0xJO0VBQ0UseUJDb0NVO0FGN0JoQjtBQUxNO0VBQ0UsNkJBQUE7QUFPUiIsInNvdXJjZXNDb250ZW50IjpbIkBpbXBvcnQgXCJoZWxwZXJzL3RhYmxlc1wiO1xuXG4uZXhwb3J0LWltcG9ydC1leGNlbC1kb2N1bWVudHMtYnRuIHtcbiAgJi5wcm9jZXNzaW5nIHtcbiAgICBjb2xvcjogYmxhY2s7XG4gIH1cbn1cblxuLmphc21pbmUtZXh0LWxpc3Qge1xuICAubWF0LXRvb2xiYXIge1xuICAgIGJ1dHRvbiB7XG4gICAgICBtYXJnaW4tcmlnaHQ6IDE2cHg7XG4gICAgfVxuICB9XG5cbiAgLmdvc3VzbHVnaS10YWJsZS13cmFwcGVyIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICAgIEBpbmNsdWRlIGphc21pbmUtZ29zdXNsdWdpLXRhYmxlO1xuXG4gICAgLmdvc3VzbHVnaS10YWJsZS1yb3cge1xuICAgICAgJi5wcm9jZXNzZWQge1xuICAgICAgICB0ZXh0LWRlY29yYXRpb246IGxpbmUtdGhyb3VnaDtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsIkBpbXBvcnQgXCIuLi92YXJpYWJsZXNcIjtcblxuQG1peGluIGphc21pbmUtZ29zdXNsdWdpLXRhYmxlIHtcbiAgLmdvc3VzbHVnaS10YWJsZS1oZWFkZXIge1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIG1hcmdpbjogMTZweCAwO1xuICB9XG5cbiAgLmdvc3VzbHVnaS10YWJsZS1yb3cge1xuICAgIG1hcmdpbjogOHB4IDA7XG4gICAgcGFkZGluZzogOHB4IDA7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcblxuICAgID4gZGl2IHtcbiAgICAgIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XG4gICAgfVxuXG4gICAgJjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkbGlnaHQtcHJpbWFyeTtcbiAgICB9XG4gIH1cbn1cbiIsIi8vQGltcG9ydCB1cmwoXCJodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tL2NzczI/ZmFtaWx5PVBsdXMrSmFrYXJ0YStTYW5zOndnaHRAMzAwOzQwMDs1MDA7NjAwOzcwMDs4MDAmZGlzcGxheT1zd2FwXCIpO1xuXG5AaW1wb3J0IHVybCgnaHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1Sb2JvdG86aXRhbCx3Z2h0QDAsMTAwOzAsMzAwOzAsNDAwOzAsNTAwOzAsNzAwOzAsOTAwOzEsMTAwOzEsMzAwOzEsNDAwOzEsNTAwOzEsNzAwOzEsOTAwJmRpc3BsYXk9c3dhcCcpO1xuXG4vLyBmb250XG4kZm9udC1mYW1pbHk6IFJvYm90bywgSGVsdmV0aWNhIE5ldWUsIHNlcmlmO1xuXG5cbi8vIGxpZ2h0IGNvbG9yIHZhcmlhYmxlXG4kc2lkZWJhcmJnOiB3aGl0ZTtcbiRiYWNrZ3JvdW5kOiB3aGl0ZTtcbiRjYXJkYmc6IHdoaXRlO1xuJHRvb2xiYXI6IHdoaXRlO1xuJGNhcmRzaGFkb3c6IHJnYigxNDUgMTU4IDE3MSAvIDMwJSkgMHB4IDBweCAycHggMHB4LCByZ2IoMTQ1IDE1OCAxNzEgLyAxMiUpIDBweCAxMnB4IDI0cHggLTRweDtcbiRob3ZlckJnQ29sb3I6ICNmNmY5ZmM7XG5cbi8vIERhcmsgY29sb3IgdmFyaWFibGVcbiRkYXJrc2lkZWJhcmJnOiAjMmEzNDQ3O1xuJGRhcmtiYWNrZ3JvdW5kOiAjMmEzNDQ3O1xuJGRhcmtjYXJkYmc6ICMyYTM0NDc7XG4kZGFya3Rvb2xiYXI6ICMyYTM0NDc7XG4kZGFya2NhcmRzaGFkb3c6IHJnYmEoMTQ1LCAxNTgsIDE3MSwgMC4zKSAwcHggMHB4IDJweCAwcHgsIHJnYmEoMTQ1LCAxNTgsIDE3MSwgMC4wMikgMHB4IDEycHggMjRweCAtNHB4O1xuJGRhcmtib3JkZXJDb2xvcjogIzMzM2Y1NTtcbiRkYXJrZm9ybWJvcmRlckNvbG9yOiAjNDY1NjcwO1xuJGRhcmtob3ZlcmJnY29sb3I6ICMzMzNmNTU7XG4kZGFya3RoZW1lbGlnaHRwcmltYXJ5OiAjMjUzNjYyO1xuJGRhcmt0aGVtZWxpZ2h0YWNjZW50OiAjMUM0NTVEO1xuJGRhcmt0aGVtZWxpZ2h0d2FybmluZzogIzREM0EyQTtcbiRkYXJrdGhlbWVsaWdodGVycm9yOiAjNEIzMTNEO1xuJGRhcmt0aGVtZWxpZ2h0c3VjY2VzczogIzFCM0M0ODtcblxuLy8gU2lkZW5hdlxuJHNpZGVuYXYtZGVza3RvcDogMTcwcHggIWRlZmF1bHQ7XG4kc2lkZW5hdi1taW5pOiA4MHB4ICFkZWZhdWx0O1xuJGhlYWRlci1oZWlnaHQ6IDYwcHggIWRlZmF1bHQ7XG5cblxuLy9Cb3JkZXJDb2xvclxuJGJvcmRlckNvbG9yOiAjZTVlYWVmO1xuJGJvcmRlcmZvcm1Db2xvcjogI2RmZTVlZjtcblxuLy8gY3VzdG9tXG4kcHJpbWFyeTogIzYzNUJGRjtcbiRhY2NlbnQ6ICMyNzg0YjY7XG4kd2FybmluZzogI2ZmYWUxZjtcbiRlcnJvcjogI2ZhODk2YjtcbiRzdWNjZXNzOiAjMTNkZWI5O1xuJHRvZ2dsZS1ncmVlbjogIzRjYWY1MDtcbiR3aGl0ZTogI2ZmZmZmZjtcblxuJGxpZ2h0OiAjZjJmNmZhO1xuXG4kZ3JheS0xMDA6ICAjN2M4ZmFjO1xuXG4kbGlnaHQtcHJpbWFyeTogI2VjZjJmZjtcbiRsaWdodC1hY2NlbnQ6ICNlOGY3ZmY7XG4kbGlnaHQtd2FybmluZzogI2ZlZjVlNTtcbiRsaWdodC1lcnJvcjogI2ZkZWRlODtcbiRsaWdodC1zdWNjZXNzOiAjZTZmZmZhO1xuXG4vLyBsYXlvdXRcbiRib3hlZFdpZHRoOiAzMDAwcHg7XG5cbiRib3JkZXItcmFkaXVzOiA3cHg7XG5cbi8vIHRleHQgY29sb3JcbiR0ZXh0UHJpbWFyeTogIzJhMzU0NztcbiR0ZXh0U2Vjb25kYXJ5OiAjNjY2O1xuJHRleHRUZXJ0aWFyeTogIzMzMztcblxuLy8gYWRkaXRpb25hbCBjb2xvcnMgZm9yIGNvbXBvbmVudHNcbiRsaWdodEVycm9yQmc6ICNmZmVkZWY7XG4kbGlnaHRCb3JkZXI6ICNmMGYwZjA7XG4kbGlnaHRHcmF5OiAjZjVmNWY1O1xuJGxpZ2h0R3JheUhvdmVyOiAjZjlmOWY5O1xuJG1lZGl1bUdyYXk6ICNkZGQ7XG4kbGlnaHRNZWRpdW1HcmF5OiAjZWVlO1xuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
      });
    }
  }
  return ListComponent;
})();

/***/ }),

/***/ 8997:
/*!***************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/list/list.constants.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHECK_INTERVAL_MS: () => (/* binding */ CHECK_INTERVAL_MS),
/* harmony export */   DOCUMENT_PROCESS_INTERVAL_MS: () => (/* binding */ DOCUMENT_PROCESS_INTERVAL_MS),
/* harmony export */   KEEP_ALIVE_INTERVAL_MS: () => (/* binding */ KEEP_ALIVE_INTERVAL_MS),
/* harmony export */   LAST_RPOCESSED_TS_LS_KEY: () => (/* binding */ LAST_RPOCESSED_TS_LS_KEY),
/* harmony export */   PARSE_FSSP_RESPONSES_INTERVAL_MS: () => (/* binding */ PARSE_FSSP_RESPONSES_INTERVAL_MS),
/* harmony export */   exportToExcelFilters: () => (/* binding */ exportToExcelFilters),
/* harmony export */   fsspResponsesFilter: () => (/* binding */ fsspResponsesFilter),
/* harmony export */   listConfirmedFilters: () => (/* binding */ listConfirmedFilters),
/* harmony export */   listFailedTodayFilters: () => (/* binding */ listFailedTodayFilters),
/* harmony export */   listPageSize: () => (/* binding */ listPageSize),
/* harmony export */   listProcessedTodayFilters: () => (/* binding */ listProcessedTodayFilters)
/* harmony export */ });
/* harmony import */ var _app_shared_fssp_response_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @app-shared/fssp-response/constants */ 1924);
/* harmony import */ var _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app-shared/interfaces/constants */ 3387);


const CHECK_INTERVAL_MS = 4000;
const LAST_RPOCESSED_TS_LS_KEY = 'lastDocumentProcessedAt';
const KEEP_ALIVE_INTERVAL_MS = 60 * 1000;
const PARSE_FSSP_RESPONSES_INTERVAL_MS = 60 * 60 * 1000;
const DOCUMENT_PROCESS_INTERVAL_MS = 61 * 60 * 1000;
const listPageSize = 1024;
const listConfirmedFilters = {
  recomendationStatus: {
    recomendation_status_id: [_app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_CONFIRMED]
  },
  recommendation_to_fssp: {
    status: _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_TO_FSSP_STATUS_CREATED
  },
  recomendationTypeFilter: {}
};
const listProcessedTodayFilters = {
  recomendationStatus: {
    recomendation_status_id: [_app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_PROCESSED]
  },
  recommendation_to_fssp: {
    status: _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_TO_FSSP_STATUS_PROCESSED,
    isToday: true
  },
  recomendationTypeFilter: {}
};
const listFailedTodayFilters = {
  recomendationStatus: {
    recomendation_status_id: [_app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_PROCESSING_FAILED]
  },
  recommendation_to_fssp: {
    status: _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_TO_FSSP_STATUS_PROCESSED,
    isToday: true
  },
  recomendationTypeFilter: {}
};
const exportToExcelFilters = {
  recomendationStatus: {
    recomendation_status_id: [_app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_CONFIRMED, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_PROCESSED, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_PROCESSING_FAILED, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_STATUS_ID_PROCESSING]
  },
  recommendation_to_fssp: {
    status: [_app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_TO_FSSP_STATUS_CREATED, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_TO_FSSP_STATUS_PROCESSED, _app_shared_interfaces_constants__WEBPACK_IMPORTED_MODULE_0__.RECOMMENDATION_TO_FSSP_STATUS_PROCESSING],
    isToday: true
  },
  recomendationTypeFilter: {}
};
const fsspResponsesFilter = {
  fssp_action_status: [_app_shared_fssp_response_constants__WEBPACK_IMPORTED_MODULE_1__.FSSP_ACTION_STATUS_WORK_IN_PROGRESS, _app_shared_fssp_response_constants__WEBPACK_IMPORTED_MODULE_1__.FSSP_ACTION_STATUS_REQUEST_SENT],
  fssp_read_status: false,
  hasDocument: false
};

/***/ }),

/***/ 9128:
/*!************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/list/list.routes.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _list_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./list.component */ 5119);
/* harmony import */ var _app_shared_guards_keycloak_auth_guard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app-shared/guards/keycloak-auth.guard */ 1837);
/* harmony import */ var _app_shared_guards_jasmine_groups_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/guards/jasmine-groups.enum */ 4003);
/* harmony import */ var _app_shared_guards_gosuslugi_logged_in_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app-shared/guards/gosuslugi-logged-in.guard */ 8656);
/* harmony import */ var _app_shared_guards_all_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @app-shared/guards/all.guard */ 8584);





const routes = [{
  path: '',
  pathMatch: 'full',
  component: _list_component__WEBPACK_IMPORTED_MODULE_0__.ListComponent,
  canActivate: [_app_shared_guards_all_guard__WEBPACK_IMPORTED_MODULE_1__["default"]],
  data: {
    roles: _app_shared_guards_jasmine_groups_enum__WEBPACK_IMPORTED_MODULE_2__.ALL_GROUPS_EXCEPT_USER_AND_OBSERVER,
    guards: [_app_shared_guards_keycloak_auth_guard__WEBPACK_IMPORTED_MODULE_3__.KeyCloakAuthGuard, _app_shared_guards_gosuslugi_logged_in_guard__WEBPACK_IMPORTED_MODULE_4__["default"]]
  }
}];

/***/ }),

/***/ 6635:
/*!*********************************************************!*\
  !*** ./projects/shared-lib/src/lib/chrome/constants.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   jasmineFsspProcessDataStorageKey: () => (/* binding */ jasmineFsspProcessDataStorageKey),
/* harmony export */   jasmineFsspResultMessageType: () => (/* binding */ jasmineFsspResultMessageType)
/* harmony export */ });
const jasmineFsspProcessDataStorageKey = 'jasmineFsspProcessData';
const jasmineFsspResultMessageType = 'jasmineFsspResultMessageType';

/***/ }),

/***/ 841:
/*!**************************************************************!*\
  !*** ./projects/shared-lib/src/lib/debtor/debtor.service.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DebtorService: () => (/* binding */ DebtorService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _app_shared_services_app_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/services/app.service */ 5700);



let DebtorService = /*#__PURE__*/(() => {
  class DebtorService {
    constructor(http, appService) {
      this.http = http;
      this.appService = appService;
    }
    editRecommendationType(debtorId, recommendationTypeId, versionId) {
      return this.http.put(`${this.appService.apiRecomendationURL}/debitors/${debtorId}/recommendation-type`, {
        recomendation_type_id: recommendationTypeId,
        version_id: parseInt(`${versionId}`, 10)
      });
    }
    editRecommendationTypes(debtorIds, recommendationTypeId, versionId) {
      return this.http.post(`${this.appService.apiRecomendationURL}/debitors/recommendation/bulk-update-type`, {
        recomendation_type_id: recommendationTypeId,
        version_id: parseInt(`${versionId}`, 10),
        debtor_ids: debtorIds
      });
    }
    editRecommendationStatus(debtorId, recommendationStatusId, versionId, gosuslugiId = undefined) {
      return this.http.put(`${this.appService.apiRecomendationURL}/debitors/${debtorId}/recommendation-status`, {
        recomendation_status_id: recommendationStatusId,
        version_id: parseInt(`${versionId}`, 10),
        gosuslugi_id: gosuslugiId
      });
    }
    editRecommendationStatuses(debtorIds, recommendationStatusId, versionId) {
      return this.http.post(`${this.appService.apiRecomendationURL}/debitors/recommendation/bulk-update-status`, {
        recomendation_status_id: recommendationStatusId,
        version_id: parseInt(`${versionId}`, 10),
        debtor_ids: debtorIds
      });
    }
    static {
      this.ɵfac = function DebtorService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || DebtorService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_app_shared_services_app_service__WEBPACK_IMPORTED_MODULE_2__.AppService));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
        token: DebtorService,
        factory: DebtorService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return DebtorService;
})();

/***/ }),

/***/ 3575:
/*!****************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/executive-doc/executive-doc.service.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExecutiveDocService: () => (/* binding */ ExecutiveDocService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _app_shared_services_app_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/services/app.service */ 5700);



let ExecutiveDocService = /*#__PURE__*/(() => {
  class ExecutiveDocService {
    constructor(http, appService) {
      this.http = http;
      this.appService = appService;
    }
    findExecutiveDocs(page, pageSize, search, filters = {}, sorts = 'asc') {
      return this.http.post(`${this.appService.apiRecomendationURL}/executive-docs`, {
        page,
        pageSize,
        search,
        filters,
        sorts
      });
    }
    exportToDocuments(search, filters = {}, executiveDocIds) {
      return this.http.post(`${this.appService.apiRecomendationURL}/executive-docs/export-to-documents`, {
        filter: {
          search,
          filters
        },
        executive_doc_ids: executiveDocIds
      });
    }
    exportToExcel(search, filters = {}) {
      return this.http.post(`${this.appService.apiRecomendationURL}/executive-docs/export-to-excel`, {
        search,
        filters
      }, {
        responseType: 'arraybuffer',
        reportProgress: true,
        observe: 'events'
      });
    }
    exportToExcelGosuslugi(search, filters = {}) {
      return this.http.post(`${this.appService.apiRecomendationURL}/executive-docs/export-to-excel-gosuslugi`, {
        search,
        filters
      }, {
        responseType: 'arraybuffer',
        reportProgress: true,
        observe: 'events'
      });
    }
    importFromExcel(file, isPreview) {
      const formData = new FormData();
      formData.append('file', file, file.name);
      return this.http.post(`${this.appService.apiRecomendationURL}/executive-docs/import-from-excel`, formData, {
        params: {
          isPreview
        }
      });
    }
    getExecutiveDoc(executiveDocId, debitorId) {
      return this.http.get(`${this.appService.apiRecomendationURL}/executive-docs/${executiveDocId}/debitors/${debitorId}`);
    }
    getCities() {
      return this.http.get(`${this.appService.apiRecomendationURL}/dictionaries/cities`);
    }
    getOffices() {
      return this.http.get(`${this.appService.apiRecomendationURL}/dictionaries/offices`);
    }
    getRecomendationStatuses() {
      return this.http.get(`${this.appService.apiRecomendationURL}/dictionaries/recomendation-statuses`);
    }
    getExecutiveProcStates() {
      return this.http.get(`${this.appService.apiRecomendationURL}/dictionaries/executive-proc-states`);
    }
    getLawsuitTypes() {
      return this.http.get(`${this.appService.apiRecomendationURL}/dictionaries/lawsuit-types`);
    }
    static {
      this.ɵfac = function ExecutiveDocService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || ExecutiveDocService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_app_shared_services_app_service__WEBPACK_IMPORTED_MODULE_2__.AppService));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
        token: ExecutiveDocService,
        factory: ExecutiveDocService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return ExecutiveDocService;
})();

/***/ }),

/***/ 1924:
/*!****************************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/fssp-response/constants/action-status.constants.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FSSP_ACTION_STATUS_REQUEST_SENT: () => (/* binding */ FSSP_ACTION_STATUS_REQUEST_SENT),
/* harmony export */   FSSP_ACTION_STATUS_WORK_IN_PROGRESS: () => (/* binding */ FSSP_ACTION_STATUS_WORK_IN_PROGRESS)
/* harmony export */ });
const FSSP_ACTION_STATUS_WORK_IN_PROGRESS = 1;
const FSSP_ACTION_STATUS_REQUEST_SENT = 2;

/***/ }),

/***/ 2141:
/*!*************************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/fssp-response/constants/pagination.constants.ts ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PAGINATION_CONSTANTS: () => (/* binding */ PAGINATION_CONSTANTS)
/* harmony export */ });
const PAGINATION_CONSTANTS = {
  MAX_PAGE_SIZE: 1000,
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [20, 50, 100, 500, 1000]
};

/***/ }),

/***/ 8353:
/*!*********************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/fssp-response/constants/search.constants.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SEARCH_CONSTANTS: () => (/* binding */ SEARCH_CONSTANTS)
/* harmony export */ });
const SEARCH_CONSTANTS = {
  MIN_SEARCH_LENGTH: 3
};

/***/ }),

/***/ 5945:
/*!****************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/fssp-response/fssp-response.service.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FsspResponseService: () => (/* binding */ FsspResponseService)
/* harmony export */ });
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./constants */ 2141);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./constants */ 8353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _services_app_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/app.service */ 5700);




let FsspResponseService = /*#__PURE__*/(() => {
  class FsspResponseService {
    constructor(http, appService) {
      this.http = http;
      this.appService = appService;
    }
    validatePaginationParams(pageSize) {
      if (pageSize > _constants__WEBPACK_IMPORTED_MODULE_0__.PAGINATION_CONSTANTS.MAX_PAGE_SIZE) {
        throw new Error(`Page size cannot exceed ${_constants__WEBPACK_IMPORTED_MODULE_0__.PAGINATION_CONSTANTS.MAX_PAGE_SIZE}`);
      }
    }
    getFilteredFsspResponses(page, pageSize, search = '', filters, sorts) {
      this.validatePaginationParams(pageSize);
      const body = {
        page,
        pageSize,
        filters: filters || {},
        sorts: sorts || {}
      };
      if (search && search.trim().length >= _constants__WEBPACK_IMPORTED_MODULE_1__.SEARCH_CONSTANTS.MIN_SEARCH_LENGTH) {
        body.search = search.trim();
      }
      return this.http.post(`${this.appService.apiRecomendationURL}/fssp-responses/filter`, body);
    }
    getFsspAnswerStatuses() {
      return this.http.get(`${this.appService.apiRecomendationURL}/fssp-responses/statuses`);
    }
    getFsspActionTypes() {
      return this.http.get(`${this.appService.apiRecomendationURL}/fssp-responses/types`);
    }
    exportToExcel(search, filters) {
      const body = {
        search: search && search.trim().length >= _constants__WEBPACK_IMPORTED_MODULE_1__.SEARCH_CONSTANTS.MIN_SEARCH_LENGTH ? search.trim() : undefined,
        filters: filters || {}
      };
      return this.http.post(`${this.appService.apiRecomendationURL}/fssp-responses/export-excel`, body, {
        observe: 'events',
        reportProgress: true,
        responseType: 'blob'
      });
    }
    uploadDocument(id, file, filename, fileDateTime) {
      const formData = new FormData();
      formData.append('file', file, filename);
      formData.append('fileDateTime', fileDateTime.toISOString());
      return this.http.post(`${this.appService.apiRecomendationURL}/fssp-responses/${id}/upload-document`, formData);
    }
    static {
      this.ɵfac = function FsspResponseService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || FsspResponseService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_services_app_service__WEBPACK_IMPORTED_MODULE_4__.AppService));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
        token: FsspResponseService,
        factory: FsspResponseService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return FsspResponseService;
})();

/***/ }),

/***/ 3387:
/*!*************************************************************!*\
  !*** ./projects/shared-lib/src/lib/interfaces/constants.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DETAILED_FILTER_STORAGE_KEY: () => (/* binding */ DETAILED_FILTER_STORAGE_KEY),
/* harmony export */   RECOMMENDATION_STATUS_ID_CHANGED_BY_IMPORT: () => (/* binding */ RECOMMENDATION_STATUS_ID_CHANGED_BY_IMPORT),
/* harmony export */   RECOMMENDATION_STATUS_ID_CHANGED_MANUALLY: () => (/* binding */ RECOMMENDATION_STATUS_ID_CHANGED_MANUALLY),
/* harmony export */   RECOMMENDATION_STATUS_ID_CONFIRMED: () => (/* binding */ RECOMMENDATION_STATUS_ID_CONFIRMED),
/* harmony export */   RECOMMENDATION_STATUS_ID_PROCESSED: () => (/* binding */ RECOMMENDATION_STATUS_ID_PROCESSED),
/* harmony export */   RECOMMENDATION_STATUS_ID_PROCESSING: () => (/* binding */ RECOMMENDATION_STATUS_ID_PROCESSING),
/* harmony export */   RECOMMENDATION_STATUS_ID_PROCESSING_FAILED: () => (/* binding */ RECOMMENDATION_STATUS_ID_PROCESSING_FAILED),
/* harmony export */   RECOMMENDATION_TO_FSSP_STATUS_CREATED: () => (/* binding */ RECOMMENDATION_TO_FSSP_STATUS_CREATED),
/* harmony export */   RECOMMENDATION_TO_FSSP_STATUS_PROCESSED: () => (/* binding */ RECOMMENDATION_TO_FSSP_STATUS_PROCESSED),
/* harmony export */   RECOMMENDATION_TO_FSSP_STATUS_PROCESSING: () => (/* binding */ RECOMMENDATION_TO_FSSP_STATUS_PROCESSING),
/* harmony export */   RECOMMENDATION_TO_FSSP_STATUS_REPLACED: () => (/* binding */ RECOMMENDATION_TO_FSSP_STATUS_REPLACED)
/* harmony export */ });
const RECOMMENDATION_STATUS_ID_CHANGED_MANUALLY = 2;
const RECOMMENDATION_STATUS_ID_CHANGED_BY_IMPORT = 3;
const RECOMMENDATION_STATUS_ID_CONFIRMED = 5;
const RECOMMENDATION_STATUS_ID_PROCESSED = 6;
const RECOMMENDATION_STATUS_ID_PROCESSING_FAILED = 7;
const RECOMMENDATION_STATUS_ID_PROCESSING = 8;
const DETAILED_FILTER_STORAGE_KEY = 'DETAILED_FILTER_DATA';
const RECOMMENDATION_TO_FSSP_STATUS_CREATED = 1;
const RECOMMENDATION_TO_FSSP_STATUS_PROCESSED = 2;
const RECOMMENDATION_TO_FSSP_STATUS_REPLACED = 3;
const RECOMMENDATION_TO_FSSP_STATUS_PROCESSING = 4;

/***/ }),

/***/ 3376:
/*!***********************************************************************!*\
  !*** ./projects/shared-lib/src/lib/interfaces/gosuslugi/constants.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FEED_ITEM_STATUS_EXECUTED: () => (/* binding */ FEED_ITEM_STATUS_EXECUTED)
/* harmony export */ });
const FEED_ITEM_STATUS_EXECUTED = 'executed';

/***/ }),

/***/ 6489:
/*!**************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/pipes/cents-to-decimal-money.pipe.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CentsToDecimalMoneyPipe)
/* harmony export */ });
/* harmony import */ var _utils_money__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/money */ 3111);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let CentsToDecimalMoneyPipe = /*#__PURE__*/(() => {
  class CentsToDecimalMoneyPipe {
    transform(value, format = false) {
      if (typeof value === 'undefined') {
        return value;
      }
      const money = (0,_utils_money__WEBPACK_IMPORTED_MODULE_0__.centsToDecimalMoney)(value);
      return format ? (0,_utils_money__WEBPACK_IMPORTED_MODULE_0__.formatCurrency)(money) : money;
    }
    static {
      this.ɵfac = function CentsToDecimalMoneyPipe_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || CentsToDecimalMoneyPipe)();
      };
    }
    static {
      this.ɵpipe = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefinePipe"]({
        name: "centsToDecimalMoney",
        type: CentsToDecimalMoneyPipe,
        pure: true
      });
    }
  }
  return CentsToDecimalMoneyPipe;
})();


/***/ }),

/***/ 5700:
/*!*************************************************************!*\
  !*** ./projects/shared-lib/src/lib/services/app.service.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppService: () => (/* binding */ AppService)
/* harmony export */ });
/* harmony import */ var _app_env_environments__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @app-env/environments */ 9114);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 6443);



let AppService = /*#__PURE__*/(() => {
  class AppService {
    constructor(http) {
      this.http = http;
      this.apiRecomendationURL = _app_env_environments__WEBPACK_IMPORTED_MODULE_0__.environments.apiRecomendationURL;
      this.apiAdminURL = _app_env_environments__WEBPACK_IMPORTED_MODULE_0__.environments.apiAdminURL;
    }
    static {
      this.ɵfac = function AppService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || AppService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
        token: AppService,
        factory: AppService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return AppService;
})();

/***/ }),

/***/ 3644:
/*!***********************************************************************!*\
  !*** ./projects/shared-lib/src/lib/services/local-storage.service.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocalStorageService: () => (/* binding */ LocalStorageService)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);

let LocalStorageService = /*#__PURE__*/(() => {
  class LocalStorageService {
    constructor() {}
    setItem(key, data) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (e) {
        console.error('Error saving to localStorage', e);
      }
    }
    getItem(key) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (e) {
        console.error('Error getting data from localStorage', e);
        return null;
      }
    }
    removeItem(key) {
      localStorage.removeItem(key);
    }
    clear() {
      localStorage.clear();
    }
    static {
      this.ɵfac = function LocalStorageService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || LocalStorageService)();
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
        token: LocalStorageService,
        factory: LocalStorageService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return LocalStorageService;
})();

/***/ }),

/***/ 3451:
/*!****************************************************!*\
  !*** ./projects/shared-lib/src/lib/utils/async.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   sleepAsync: () => (/* binding */ sleepAsync)
/* harmony export */ });
function sleepAsync(millis) {
  return new Promise(resolve => setTimeout(resolve, millis));
}

/***/ }),

/***/ 2774:
/*!********************************************************!*\
  !*** ./projects/shared-lib/src/lib/utils/constants.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JASMINE_COUNTRY_CODE: () => (/* binding */ JASMINE_COUNTRY_CODE),
/* harmony export */   JASMINE_DATE_FORMAT: () => (/* binding */ JASMINE_DATE_FORMAT),
/* harmony export */   JASMINE_DATE_TIME_FORMAT: () => (/* binding */ JASMINE_DATE_TIME_FORMAT),
/* harmony export */   JASMINE_DATE_TIME_FRACTIONS_FORMAT: () => (/* binding */ JASMINE_DATE_TIME_FRACTIONS_FORMAT),
/* harmony export */   JASMINE_LOCALE_RU: () => (/* binding */ JASMINE_LOCALE_RU),
/* harmony export */   RU_DATE_FORMATS: () => (/* binding */ RU_DATE_FORMATS)
/* harmony export */ });
const JASMINE_COUNTRY_CODE = 'RU';
const JASMINE_DATE_FORMAT = 'dd.MM.YYYY';
const JASMINE_DATE_TIME_FORMAT = 'dd.MM.YYYY HH:mm:ss';
const JASMINE_DATE_TIME_FRACTIONS_FORMAT = `${JASMINE_DATE_TIME_FORMAT}.SSS`;
const JASMINE_LOCALE_RU = `ru-${JASMINE_COUNTRY_CODE}`;
const RU_DATE_FORMATS = {
  parse: {
    dateInput: 'DD.MM.YYYY'
  },
  display: {
    dateInput: 'DD.MM.YYYY',
    monthYearLabel: 'MMMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY'
  }
};

/***/ }),

/***/ 2579:
/*!***************************************************!*\
  !*** ./projects/shared-lib/src/lib/utils/date.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RussianDateAdapter: () => (/* binding */ RussianDateAdapter),
/* harmony export */   RussianDateFormatter: () => (/* binding */ RussianDateFormatter),
/* harmony export */   convertDateRangeToISO: () => (/* binding */ convertDateRangeToISO),
/* harmony export */   formatDate: () => (/* binding */ formatDate),
/* harmony export */   formatInterval: () => (/* binding */ formatInterval)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./constants */ 2774);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/core */ 4646);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);




/**
 * @param value
 * @param format
 * @param locale
 */
function formatDate(value, format = _constants__WEBPACK_IMPORTED_MODULE_0__.JASMINE_DATE_FORMAT, locale = _constants__WEBPACK_IMPORTED_MODULE_0__.JASMINE_LOCALE_RU) {
  if (value === null || typeof value === 'undefined') {
    return value;
  }
  return (0,_angular_common__WEBPACK_IMPORTED_MODULE_1__.formatDate)(value, format, locale);
}
function formatInterval(differenceInMilliseconds) {
  const seconds = Math.floor(differenceInMilliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const remainingSeconds = seconds % 60;
  const remainingMinutes = minutes % 60;
  const remainingHours = hours % 24;
  return [[days, 'д.'], [remainingHours, 'ч.'], [remainingMinutes, 'мин.'], [remainingSeconds, 'сек.']].filter(x => !!x[0]).map(x => `${x[0]} ${x[1]}`).join(' ');
}
function convertDateRangeToISO(dateRange) {
  if (!dateRange) return null;
  const result = {
    from: dateRange.from,
    to: dateRange.to
  };
  if (result.from) {
    const fromDate = new Date(result.from);
    // Устанавливаем время на начало дня для "от"
    fromDate.setHours(0, 0, 0, 0);
    result.from = fromDate.toISOString();
  }
  if (result.to) {
    const toDate = new Date(result.to);
    // Устанавливаем время на конец дня для "до"
    toDate.setHours(23, 59, 59, 999);
    result.to = toDate.toISOString();
  }
  return result;
}
let RussianDateFormatter = /*#__PURE__*/(() => {
  class RussianDateFormatter {
    static format(date, displayFormat) {
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      const monthNames = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
      switch (displayFormat) {
        case 'DD.MM.YYYY':
          return `${day}.${month}.${year}`;
        case 'MMMM YYYY':
          return `${monthNames[date.getMonth()]} ${year}`;
        case 'LL':
          return `${day} ${monthNames[date.getMonth()]} ${year} г.`;
        default:
          return date.toDateString();
      }
    }
    static {
      this.ɵfac = function RussianDateFormatter_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || RussianDateFormatter)();
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
        token: RussianDateFormatter,
        factory: RussianDateFormatter.ɵfac
      });
    }
  }
  return RussianDateFormatter;
})();
let RussianDateAdapter = /*#__PURE__*/(() => {
  class RussianDateAdapter extends _angular_material_core__WEBPACK_IMPORTED_MODULE_3__.NativeDateAdapter {
    format(date, displayFormat) {
      return RussianDateFormatter.format(date, displayFormat);
    }
    parse(value) {
      if (typeof value === 'string' && value.indexOf('.') > -1) {
        const [day, month, year] = value.split('.');
        return new Date(+year, +month - 1, +day);
      }
      return super.parse(value);
    }
    getFirstDayOfWeek() {
      return 1; // Monday as first day of week
    }
    static {
      this.ɵfac = /*@__PURE__*/(() => {
        let ɵRussianDateAdapter_BaseFactory;
        return function RussianDateAdapter_Factory(__ngFactoryType__) {
          return (ɵRussianDateAdapter_BaseFactory || (ɵRussianDateAdapter_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](RussianDateAdapter)))(__ngFactoryType__ || RussianDateAdapter);
        };
      })();
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
        token: RussianDateAdapter,
        factory: RussianDateAdapter.ɵfac
      });
    }
  }
  return RussianDateAdapter;
})();

/***/ }),

/***/ 7529:
/*!***************************************************!*\
  !*** ./projects/shared-lib/src/lib/utils/file.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CONTENT_TYPE_DOCX: () => (/* binding */ CONTENT_TYPE_DOCX),
/* harmony export */   CONTENT_TYPE_PDF: () => (/* binding */ CONTENT_TYPE_PDF),
/* harmony export */   CONTENT_TYPE_XLSX: () => (/* binding */ CONTENT_TYPE_XLSX),
/* harmony export */   CONTENT_TYPE_ZIP: () => (/* binding */ CONTENT_TYPE_ZIP),
/* harmony export */   downloadFile: () => (/* binding */ downloadFile),
/* harmony export */   humanFileSize: () => (/* binding */ humanFileSize)
/* harmony export */ });
const CONTENT_TYPE_XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const CONTENT_TYPE_DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const CONTENT_TYPE_ZIP = 'application/zip';
const CONTENT_TYPE_PDF = 'application/pdf';
function downloadFile(data, type) {
  if (data === null) {
    return 'Содержимое пустое.';
  }
  const blob = new Blob([data], {
    type
  });
  const url = window.URL.createObjectURL(blob);
  const pwa = window.open(url);
  if (!pwa || pwa.closed || typeof pwa.closed == 'undefined') {
    return 'Пожалуйста разрешите всплывающие окна и попробуйте ещё раз.';
  }
  return true;
}
/**
 * Format bytes as human-readable text.
 *
 * @param bytes Number of bytes.
 * @param si True to use metric (SI) units, aka powers of 1000. False to use
 *           binary (IEC), aka powers of 1024.
 * @param dp Number of decimal places to display.
 *
 * @return Formatted string.
 */
function humanFileSize(bytes, si = false, dp = 1) {
  if (!bytes) {
    return '0';
  }
  const thresh = si ? 1000 : 1024;
  if (Math.abs(bytes) < thresh) {
    return bytes + ' B';
  }
  const units = si ? ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'] : ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
  let u = -1;
  const r = 10 ** dp;
  do {
    bytes /= thresh;
    ++u;
  } while (Math.round(Math.abs(bytes) * r) / r >= thresh && u < units.length - 1);
  return bytes.toFixed(dp) + ' ' + units[u];
}

/***/ }),

/***/ 3111:
/*!****************************************************!*\
  !*** ./projects/shared-lib/src/lib/utils/money.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   centsToDecimalMoney: () => (/* binding */ centsToDecimalMoney),
/* harmony export */   decimalMoneyToCents: () => (/* binding */ decimalMoneyToCents),
/* harmony export */   formatCurrency: () => (/* binding */ formatCurrency)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./constants */ 2774);


function centsToDecimalMoney(cents) {
  return parseFloat(`${cents / 100}`);
}
function decimalMoneyToCents(money) {
  return parseInt(`${money * 100}`, 10);
}
/**
 * @param value
 * @param locale
 * @param currency
 * @param currencyCode
 */
function formatCurrency(value, locale = _constants__WEBPACK_IMPORTED_MODULE_0__.JASMINE_LOCALE_RU, currency = '₽', currencyCode = 'RUB') {
  return (0,_angular_common__WEBPACK_IMPORTED_MODULE_1__.formatCurrency)(value, locale, currency, currencyCode);
}

/***/ })

}]);
//# sourceMappingURL=128.js.map
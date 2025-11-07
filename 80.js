"use strict";
(self["webpackChunkgosuslugi"] = self["webpackChunkgosuslugi"] || []).push([[80],{

/***/ 6861:
/*!*************************************************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/poc-download-pdf-order-view/poc-download-pdf-order-view.component.ts ***!
  \*************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PocDownloadPdfOrderViewComponent: () => (/* binding */ PocDownloadPdfOrderViewComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/material/dialog */ 2587);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _app_shared_services_gosuslugi_data_transform_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/services/gosuslugi-data-transform.service */ 1947);
/* harmony import */ var _app_shared_services_snack_bar_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app-shared/services/snack-bar.service */ 4113);







const _c0 = () => ({
  "row": true,
  "gosuslugi-table-row": true
});
function PocDownloadPdfOrderViewComponent_For_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 5)(1, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "div", 3)(4, "a", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function PocDownloadPdfOrderViewComponent_For_48_Template_a_click_4_listener($event) {
      const file_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r2.downloadFile($event, file_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const file_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction0"](6, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](file_r2.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](file_r2.link);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](file_r2.mimeType);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](file_r2.fileName);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](file_r2.fileSize);
  }
}
function PocDownloadPdfOrderViewComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 6)(1, "div", 10)(2, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "No file attachments.");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
}
let PocDownloadPdfOrderViewComponent = /*#__PURE__*/(() => {
  class PocDownloadPdfOrderViewComponent {
    constructor(gosuslugiDataTransformService, snackBarService) {
      this.gosuslugiDataTransformService = gosuslugiDataTransformService;
      this.snackBarService = snackBarService;
      this.feedItem = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MAT_DIALOG_DATA);
      this.files = [];
    }
    ngOnInit() {
      this.files = [
      //...(this.feedItem?.detail?.order?.orderAttachmentFiles || []),
      ...(this.feedItem?.detail?.order?.orderResponseFiles || [])].sort((a, b) => a.fileName.localeCompare(b.fileName));
    }
    downloadFile(event, file) {
      event.preventDefault();
      event.stopPropagation();
      const link = this.gosuslugiDataTransformService.getFileDownloadLink(file);
      if (!link) {
        this.snackBarService.error('Could not build download link.');
        return;
      }
      window.open(link, '_blank');
    }
    static {
      this.ɵfac = function PocDownloadPdfOrderViewComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || PocDownloadPdfOrderViewComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_app_shared_services_gosuslugi_data_transform_service__WEBPACK_IMPORTED_MODULE_2__["default"]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_app_shared_services_snack_bar_service__WEBPACK_IMPORTED_MODULE_3__["default"]));
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
        type: PocDownloadPdfOrderViewComponent,
        selectors: [["app-poc-download-pdf-order-view"]],
        decls: 53,
        vars: 8,
        consts: [["mat-dialog-title", ""], [1, "jasmine-ext-poc-download-pdf-order-view"], [1, "row", "gosuslugi-table-header"], [1, "col-md-2"], [1, "col-md-4"], [3, "ngClass"], [1, "row", "gosuslugi-table-row"], ["align", "end"], ["mat-button", "", "mat-dialog-close", ""], ["href", "#", 3, "click"], [1, "col-md-12"]],
        template: function PocDownloadPdfOrderViewComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "h2", 0);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "mat-dialog-content")(3, "div", 1);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](4, "hr");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](5, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6, "Details");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "dl")(8, "dt");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9, "ID");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "dd");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](12, "dt");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](13, "Ext ID");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](14, "dd");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](15);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](16, "dt");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](17, "Title");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](18, "dd");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](19);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](20, "dt");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](21, "Subtitle");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](22, "dd");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](23);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](24, "dt");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](25, "Date");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](26, "dd");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](27);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](28, "dt");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](29, "Status");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](30, "dd");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](31);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](32, "hr");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](33, "h3");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](34, "File attachments");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](35, "div")(36, "div", 2)(37, "div", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](38, "ID");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](39, "div", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](40, "Link");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](41, "div", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](42, "Mime type");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](43, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](44, "Filename");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](45, "div", 3);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](46, "File size");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterCreate"](47, PocDownloadPdfOrderViewComponent_For_48_Template, 12, 7, "div", 5, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeaterTrackByIndex"]);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](49, PocDownloadPdfOrderViewComponent_Conditional_49_Template, 4, 0, "div", 6);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](50, "mat-dialog-actions", 7)(51, "button", 8);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](52, "\u0417\u0430\u043A\u0440\u044B\u0442\u044C");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          }
          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"]("Feed Item ", ctx.feedItem.id, "");
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](10);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.feedItem.id);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.feedItem.extId);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.feedItem.title);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.feedItem.subTitle);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.feedItem.date);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](4);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.feedItem.status);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](16);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrepeater"](ctx.files);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵconditional"](ctx.files.length < 1 ? 49 : -1);
          }
        },
        dependencies: [_angular_material_button__WEBPACK_IMPORTED_MODULE_4__.MatButton, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogActions, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogClose, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogContent, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_1__.MatDialogTitle, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgClass],
        styles: ["@import url(https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 900[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 100[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];1,900&display=swap)[_ngcontent-%COMP%];.jasmine-ext-poc-download-pdf-order-view[_ngcontent-%COMP%]   .gosuslugi-table-header[_ngcontent-%COMP%] {\n  font-weight: bold;\n  margin: 16px 0;\n}\n.jasmine-ext-poc-download-pdf-order-view[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  padding: 8px 0;\n  align-items: center;\n}\n.jasmine-ext-poc-download-pdf-order-view[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  word-break: break-word;\n}\n.jasmine-ext-poc-download-pdf-order-view[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%]:hover {\n  background-color: #ecf2ff;\n}\n.jasmine-ext-poc-download-pdf-order-view[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  font-weight: bold;\n  text-decoration: underline;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL2Fzc2V0cy9zY3NzL2hlbHBlcnMvX3RhYmxlcy5zY3NzIiwid2VicGFjazovLy4vcHJvamVjdHMvZ29zdXNsdWdpL2FuZ3VsYXIvc3JjL2FwcC9tb2R1bGVzL3BvYy1kb3dubG9hZC1wZGYtb3JkZXItdmlldy9wb2MtZG93bmxvYWQtcGRmLW9yZGVyLXZpZXcuY29tcG9uZW50LnNjc3MiLCJ3ZWJwYWNrOi8vLi9hc3NldHMvc2Nzcy9fdmFyaWFibGVzLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0U7RUFDRSxpQkFBQTtFQUNBLGNBQUE7QUNESjtBRElFO0VBQ0UsYUFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtBQ0ZKO0FESUk7RUFDRSxzQkFBQTtBQ0ZOO0FES0k7RUFDRSx5QkVvQ1U7QUR2Q2hCO0FBVkU7RUFDRSxpQkFBQTtFQUNBLDBCQUFBO0FBWUoiLCJzb3VyY2VzQ29udGVudCI6WyJAaW1wb3J0IFwiLi4vdmFyaWFibGVzXCI7XG5cbkBtaXhpbiBqYXNtaW5lLWdvc3VzbHVnaS10YWJsZSB7XG4gIC5nb3N1c2x1Z2ktdGFibGUtaGVhZGVyIHtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBtYXJnaW46IDE2cHggMDtcbiAgfVxuXG4gIC5nb3N1c2x1Z2ktdGFibGUtcm93IHtcbiAgICBtYXJnaW46IDhweCAwO1xuICAgIHBhZGRpbmc6IDhweCAwO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cbiAgICA+IGRpdiB7XG4gICAgICB3b3JkLWJyZWFrOiBicmVhay13b3JkO1xuICAgIH1cblxuICAgICY6aG92ZXIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogJGxpZ2h0LXByaW1hcnk7XG4gICAgfVxuICB9XG59XG4iLCJAaW1wb3J0IFwiaGVscGVycy90YWJsZXNcIjtcblxuLmphc21pbmUtZXh0LXBvYy1kb3dubG9hZC1wZGYtb3JkZXItdmlldyB7XG4gIEBpbmNsdWRlIGphc21pbmUtZ29zdXNsdWdpLXRhYmxlO1xuXG4gIGR0IHtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTtcbiAgfVxufVxuIiwiLy9AaW1wb3J0IHVybChcImh0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20vY3NzMj9mYW1pbHk9UGx1cytKYWthcnRhK1NhbnM6d2dodEAzMDA7NDAwOzUwMDs2MDA7NzAwOzgwMCZkaXNwbGF5PXN3YXBcIik7XG5cbkBpbXBvcnQgdXJsKCdodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tL2NzczI/ZmFtaWx5PVJvYm90bzppdGFsLHdnaHRAMCwxMDA7MCwzMDA7MCw0MDA7MCw1MDA7MCw3MDA7MCw5MDA7MSwxMDA7MSwzMDA7MSw0MDA7MSw1MDA7MSw3MDA7MSw5MDAmZGlzcGxheT1zd2FwJyk7XG5cbi8vIGZvbnRcbiRmb250LWZhbWlseTogUm9ib3RvLCBIZWx2ZXRpY2EgTmV1ZSwgc2VyaWY7XG5cblxuLy8gbGlnaHQgY29sb3IgdmFyaWFibGVcbiRzaWRlYmFyYmc6IHdoaXRlO1xuJGJhY2tncm91bmQ6IHdoaXRlO1xuJGNhcmRiZzogd2hpdGU7XG4kdG9vbGJhcjogd2hpdGU7XG4kY2FyZHNoYWRvdzogcmdiKDE0NSAxNTggMTcxIC8gMzAlKSAwcHggMHB4IDJweCAwcHgsIHJnYigxNDUgMTU4IDE3MSAvIDEyJSkgMHB4IDEycHggMjRweCAtNHB4O1xuJGhvdmVyQmdDb2xvcjogI2Y2ZjlmYztcblxuLy8gRGFyayBjb2xvciB2YXJpYWJsZVxuJGRhcmtzaWRlYmFyYmc6ICMyYTM0NDc7XG4kZGFya2JhY2tncm91bmQ6ICMyYTM0NDc7XG4kZGFya2NhcmRiZzogIzJhMzQ0NztcbiRkYXJrdG9vbGJhcjogIzJhMzQ0NztcbiRkYXJrY2FyZHNoYWRvdzogcmdiYSgxNDUsIDE1OCwgMTcxLCAwLjMpIDBweCAwcHggMnB4IDBweCwgcmdiYSgxNDUsIDE1OCwgMTcxLCAwLjAyKSAwcHggMTJweCAyNHB4IC00cHg7XG4kZGFya2JvcmRlckNvbG9yOiAjMzMzZjU1O1xuJGRhcmtmb3JtYm9yZGVyQ29sb3I6ICM0NjU2NzA7XG4kZGFya2hvdmVyYmdjb2xvcjogIzMzM2Y1NTtcbiRkYXJrdGhlbWVsaWdodHByaW1hcnk6ICMyNTM2NjI7XG4kZGFya3RoZW1lbGlnaHRhY2NlbnQ6ICMxQzQ1NUQ7XG4kZGFya3RoZW1lbGlnaHR3YXJuaW5nOiAjNEQzQTJBO1xuJGRhcmt0aGVtZWxpZ2h0ZXJyb3I6ICM0QjMxM0Q7XG4kZGFya3RoZW1lbGlnaHRzdWNjZXNzOiAjMUIzQzQ4O1xuXG4vLyBTaWRlbmF2XG4kc2lkZW5hdi1kZXNrdG9wOiAxNzBweCAhZGVmYXVsdDtcbiRzaWRlbmF2LW1pbmk6IDgwcHggIWRlZmF1bHQ7XG4kaGVhZGVyLWhlaWdodDogNjBweCAhZGVmYXVsdDtcblxuXG4vL0JvcmRlckNvbG9yXG4kYm9yZGVyQ29sb3I6ICNlNWVhZWY7XG4kYm9yZGVyZm9ybUNvbG9yOiAjZGZlNWVmO1xuXG4vLyBjdXN0b21cbiRwcmltYXJ5OiAjNjM1QkZGO1xuJGFjY2VudDogIzI3ODRiNjtcbiR3YXJuaW5nOiAjZmZhZTFmO1xuJGVycm9yOiAjZmE4OTZiO1xuJHN1Y2Nlc3M6ICMxM2RlYjk7XG4kdG9nZ2xlLWdyZWVuOiAjNGNhZjUwO1xuJHdoaXRlOiAjZmZmZmZmO1xuXG4kbGlnaHQ6ICNmMmY2ZmE7XG5cbiRncmF5LTEwMDogICM3YzhmYWM7XG5cbiRsaWdodC1wcmltYXJ5OiAjZWNmMmZmO1xuJGxpZ2h0LWFjY2VudDogI2U4ZjdmZjtcbiRsaWdodC13YXJuaW5nOiAjZmVmNWU1O1xuJGxpZ2h0LWVycm9yOiAjZmRlZGU4O1xuJGxpZ2h0LXN1Y2Nlc3M6ICNlNmZmZmE7XG5cbi8vIGxheW91dFxuJGJveGVkV2lkdGg6IDMwMDBweDtcblxuJGJvcmRlci1yYWRpdXM6IDdweDtcblxuLy8gdGV4dCBjb2xvclxuJHRleHRQcmltYXJ5OiAjMmEzNTQ3O1xuJHRleHRTZWNvbmRhcnk6ICM2NjY7XG4kdGV4dFRlcnRpYXJ5OiAjMzMzO1xuXG4vLyBhZGRpdGlvbmFsIGNvbG9ycyBmb3IgY29tcG9uZW50c1xuJGxpZ2h0RXJyb3JCZzogI2ZmZWRlZjtcbiRsaWdodEJvcmRlcjogI2YwZjBmMDtcbiRsaWdodEdyYXk6ICNmNWY1ZjU7XG4kbGlnaHRHcmF5SG92ZXI6ICNmOWY5Zjk7XG4kbWVkaXVtR3JheTogI2RkZDtcbiRsaWdodE1lZGl1bUdyYXk6ICNlZWU7XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
      });
    }
  }
  return PocDownloadPdfOrderViewComponent;
})();

/***/ }),

/***/ 1031:
/*!***************************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/poc-download-pdf/poc-download-pdf.component.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PocDownloadPdfComponent: () => (/* binding */ PocDownloadPdfComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _app_shared_components_components_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @app-shared/components/components.module */ 3568);
/* harmony import */ var _app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app-shared/services/gosuslugi.service */ 1219);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 316);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/dialog */ 2587);
/* harmony import */ var _poc_download_pdf_order_view_poc_download_pdf_order_view_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../poc-download-pdf-order-view/poc-download-pdf-order-view.component */ 6861);
/* harmony import */ var _shared_lib_src_lib_components_loading_shade_loading_shade_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../../shared-lib/src/lib/components/loading-shade/loading-shade.component */ 9292);









const _c0 = () => ({
  "row": true,
  "gosuslugi-table-row": true
});
function PocDownloadPdfComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function PocDownloadPdfComponent_For_19_Template_div_click_0_listener() {
      const feedItem_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.onRowClick(feedItem_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](7, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](9, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](11, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const feedItem_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction0"](7, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](feedItem_r2.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](feedItem_r2.extId);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](feedItem_r2.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](feedItem_r2.subTitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](feedItem_r2.date);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](feedItem_r2.status);
  }
}
function PocDownloadPdfComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 6)(1, "div", 8)(2, "h4");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3, "Feed is empty.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
}
let PocDownloadPdfComponent = /*#__PURE__*/(() => {
  class PocDownloadPdfComponent {
    constructor(gosuslugiService, changeDetectorRef) {
      this.gosuslugiService = gosuslugiService;
      this.changeDetectorRef = changeDetectorRef;
      this.isLoading = false;
      this.feedItems = [];
      this.dialog = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MatDialog);
    }
    ngOnInit() {
      this.getFeed();
    }
    getFeed() {
      this.isLoading = true;
      this.gosuslugiService.getFeed().subscribe({
        next: data => {
          this.feedItems = data.items;
          this.isLoading = false;
          this.changeDetectorRef.markForCheck();
        },
        error: error => {
          console.error(error);
          this.isLoading = false;
          this.changeDetectorRef.markForCheck();
        }
      });
    }
    onRowClick(feedItem) {
      this.isLoading = true;
      this.gosuslugiService.getFeedItem(feedItem.id).subscribe({
        next: data => {
          this.isLoading = false;
          this.changeDetectorRef.markForCheck();
          this.dialog.open(_poc_download_pdf_order_view_poc_download_pdf_order_view_component__WEBPACK_IMPORTED_MODULE_0__.PocDownloadPdfOrderViewComponent, {
            data,
            maxWidth: '60vw',
            maxHeight: '90vh',
            width: '100%'
          });
        },
        error: error => {
          console.error(error);
          this.isLoading = false;
          this.changeDetectorRef.markForCheck();
        }
      });
    }
    static {
      this.ɵfac = function PocDownloadPdfComponent_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || PocDownloadPdfComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_3__["default"]), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef));
      };
    }
    static {
      this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
        type: PocDownloadPdfComponent,
        selectors: [["app-poc-download-pdf"]],
        decls: 21,
        vars: 2,
        consts: [[1, "jasmine-ext-poc-download-pdf"], [1, "mat-mdc-card-content"], [3, "isVisible"], [1, "row", "gosuslugi-table-header"], [1, "col-md-2"], [3, "ngClass"], [1, "row", "gosuslugi-table-row"], [3, "click", "ngClass"], [1, "col-md-12"]],
        template: function PocDownloadPdfComponent_Template(rf, ctx) {
          if (rf & 1) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0)(1, "mat-card")(2, "mat-card-content", 1);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](3, "app-loading-shade", 2);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "div")(5, "div", 3)(6, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, "ID");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](8, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9, "Ext ID");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11, "Title");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](13, "Subtitle");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](14, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](15, "Date");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](16, "div", 4);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](17, "Status");
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterCreate"](18, PocDownloadPdfComponent_For_19_Template, 13, 8, "div", 5, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeaterTrackByIndex"]);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](20, PocDownloadPdfComponent_Conditional_20_Template, 4, 0, "div", 6);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()()();
          }
          if (rf & 2) {
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("isVisible", ctx.isLoading);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](15);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrepeater"](ctx.feedItems);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
            _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵconditional"](ctx.feedItems.length < 1 ? 20 : -1);
          }
        },
        dependencies: [_angular_material_card__WEBPACK_IMPORTED_MODULE_4__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_4__.MatCardContent, _app_shared_components_components_module__WEBPACK_IMPORTED_MODULE_5__.ComponentsModule, _shared_lib_src_lib_components_loading_shade_loading_shade_component__WEBPACK_IMPORTED_MODULE_6__.LoadingShadeComponent, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgClass],
        styles: ["@import url(https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];0[_ngcontent-%COMP%], 900[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 100[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 300[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 400[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 500[_ngcontent-%COMP%];1[_ngcontent-%COMP%], 700[_ngcontent-%COMP%];1,900&display=swap)[_ngcontent-%COMP%];.jasmine-ext-poc-download-pdf[_ngcontent-%COMP%]   .gosuslugi-table-header[_ngcontent-%COMP%] {\n  font-weight: bold;\n  margin: 16px 0;\n}\n.jasmine-ext-poc-download-pdf[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  padding: 8px 0;\n  align-items: center;\n}\n.jasmine-ext-poc-download-pdf[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  word-break: break-word;\n}\n.jasmine-ext-poc-download-pdf[_ngcontent-%COMP%]   .gosuslugi-table-row[_ngcontent-%COMP%]:hover {\n  background-color: #ecf2ff;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL2Fzc2V0cy9zY3NzL2hlbHBlcnMvX3RhYmxlcy5zY3NzIiwid2VicGFjazovLy4vcHJvamVjdHMvZ29zdXNsdWdpL2FuZ3VsYXIvc3JjL2FwcC9tb2R1bGVzL3BvYy1kb3dubG9hZC1wZGYvcG9jLWRvd25sb2FkLXBkZi5jb21wb25lbnQuc2NzcyIsIndlYnBhY2s6Ly8uL2Fzc2V0cy9zY3NzL192YXJpYWJsZXMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHRTtFQUNFLGlCQUFBO0VBQ0EsY0FBQTtBQ0RKO0FESUU7RUFDRSxhQUFBO0VBQ0EsY0FBQTtFQUNBLG1CQUFBO0FDRko7QURJSTtFQUNFLHNCQUFBO0FDRk47QURLSTtFQUNFLHlCRW9DVTtBRHZDaEIiLCJzb3VyY2VzQ29udGVudCI6WyJAaW1wb3J0IFwiLi4vdmFyaWFibGVzXCI7XG5cbkBtaXhpbiBqYXNtaW5lLWdvc3VzbHVnaS10YWJsZSB7XG4gIC5nb3N1c2x1Z2ktdGFibGUtaGVhZGVyIHtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBtYXJnaW46IDE2cHggMDtcbiAgfVxuXG4gIC5nb3N1c2x1Z2ktdGFibGUtcm93IHtcbiAgICBtYXJnaW46IDhweCAwO1xuICAgIHBhZGRpbmc6IDhweCAwO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cbiAgICA+IGRpdiB7XG4gICAgICB3b3JkLWJyZWFrOiBicmVhay13b3JkO1xuICAgIH1cblxuICAgICY6aG92ZXIge1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogJGxpZ2h0LXByaW1hcnk7XG4gICAgfVxuICB9XG59XG4iLCJAaW1wb3J0IHVybChcImh0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20vY3NzMj9mYW1pbHk9Um9ib3RvOml0YWwsd2dodEAwLDEwMDswLDMwMDswLDQwMDswLDUwMDswLDcwMDswLDkwMDsxLDEwMDsxLDMwMDsxLDQwMDsxLDUwMDsxLDcwMDsxLDkwMCZkaXNwbGF5PXN3YXBcIik7XG4uamFzbWluZS1leHQtcG9jLWRvd25sb2FkLXBkZiAuZ29zdXNsdWdpLXRhYmxlLWhlYWRlciB7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBtYXJnaW46IDE2cHggMDtcbn1cbi5qYXNtaW5lLWV4dC1wb2MtZG93bmxvYWQtcGRmIC5nb3N1c2x1Z2ktdGFibGUtcm93IHtcbiAgbWFyZ2luOiA4cHggMDtcbiAgcGFkZGluZzogOHB4IDA7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4uamFzbWluZS1leHQtcG9jLWRvd25sb2FkLXBkZiAuZ29zdXNsdWdpLXRhYmxlLXJvdyA+IGRpdiB7XG4gIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XG59XG4uamFzbWluZS1leHQtcG9jLWRvd25sb2FkLXBkZiAuZ29zdXNsdWdpLXRhYmxlLXJvdzpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNlY2YyZmY7XG59IiwiLy9AaW1wb3J0IHVybChcImh0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb20vY3NzMj9mYW1pbHk9UGx1cytKYWthcnRhK1NhbnM6d2dodEAzMDA7NDAwOzUwMDs2MDA7NzAwOzgwMCZkaXNwbGF5PXN3YXBcIik7XG5cbkBpbXBvcnQgdXJsKCdodHRwczovL2ZvbnRzLmdvb2dsZWFwaXMuY29tL2NzczI/ZmFtaWx5PVJvYm90bzppdGFsLHdnaHRAMCwxMDA7MCwzMDA7MCw0MDA7MCw1MDA7MCw3MDA7MCw5MDA7MSwxMDA7MSwzMDA7MSw0MDA7MSw1MDA7MSw3MDA7MSw5MDAmZGlzcGxheT1zd2FwJyk7XG5cbi8vIGZvbnRcbiRmb250LWZhbWlseTogUm9ib3RvLCBIZWx2ZXRpY2EgTmV1ZSwgc2VyaWY7XG5cblxuLy8gbGlnaHQgY29sb3IgdmFyaWFibGVcbiRzaWRlYmFyYmc6IHdoaXRlO1xuJGJhY2tncm91bmQ6IHdoaXRlO1xuJGNhcmRiZzogd2hpdGU7XG4kdG9vbGJhcjogd2hpdGU7XG4kY2FyZHNoYWRvdzogcmdiKDE0NSAxNTggMTcxIC8gMzAlKSAwcHggMHB4IDJweCAwcHgsIHJnYigxNDUgMTU4IDE3MSAvIDEyJSkgMHB4IDEycHggMjRweCAtNHB4O1xuJGhvdmVyQmdDb2xvcjogI2Y2ZjlmYztcblxuLy8gRGFyayBjb2xvciB2YXJpYWJsZVxuJGRhcmtzaWRlYmFyYmc6ICMyYTM0NDc7XG4kZGFya2JhY2tncm91bmQ6ICMyYTM0NDc7XG4kZGFya2NhcmRiZzogIzJhMzQ0NztcbiRkYXJrdG9vbGJhcjogIzJhMzQ0NztcbiRkYXJrY2FyZHNoYWRvdzogcmdiYSgxNDUsIDE1OCwgMTcxLCAwLjMpIDBweCAwcHggMnB4IDBweCwgcmdiYSgxNDUsIDE1OCwgMTcxLCAwLjAyKSAwcHggMTJweCAyNHB4IC00cHg7XG4kZGFya2JvcmRlckNvbG9yOiAjMzMzZjU1O1xuJGRhcmtmb3JtYm9yZGVyQ29sb3I6ICM0NjU2NzA7XG4kZGFya2hvdmVyYmdjb2xvcjogIzMzM2Y1NTtcbiRkYXJrdGhlbWVsaWdodHByaW1hcnk6ICMyNTM2NjI7XG4kZGFya3RoZW1lbGlnaHRhY2NlbnQ6ICMxQzQ1NUQ7XG4kZGFya3RoZW1lbGlnaHR3YXJuaW5nOiAjNEQzQTJBO1xuJGRhcmt0aGVtZWxpZ2h0ZXJyb3I6ICM0QjMxM0Q7XG4kZGFya3RoZW1lbGlnaHRzdWNjZXNzOiAjMUIzQzQ4O1xuXG4vLyBTaWRlbmF2XG4kc2lkZW5hdi1kZXNrdG9wOiAxNzBweCAhZGVmYXVsdDtcbiRzaWRlbmF2LW1pbmk6IDgwcHggIWRlZmF1bHQ7XG4kaGVhZGVyLWhlaWdodDogNjBweCAhZGVmYXVsdDtcblxuXG4vL0JvcmRlckNvbG9yXG4kYm9yZGVyQ29sb3I6ICNlNWVhZWY7XG4kYm9yZGVyZm9ybUNvbG9yOiAjZGZlNWVmO1xuXG4vLyBjdXN0b21cbiRwcmltYXJ5OiAjNjM1QkZGO1xuJGFjY2VudDogIzI3ODRiNjtcbiR3YXJuaW5nOiAjZmZhZTFmO1xuJGVycm9yOiAjZmE4OTZiO1xuJHN1Y2Nlc3M6ICMxM2RlYjk7XG4kdG9nZ2xlLWdyZWVuOiAjNGNhZjUwO1xuJHdoaXRlOiAjZmZmZmZmO1xuXG4kbGlnaHQ6ICNmMmY2ZmE7XG5cbiRncmF5LTEwMDogICM3YzhmYWM7XG5cbiRsaWdodC1wcmltYXJ5OiAjZWNmMmZmO1xuJGxpZ2h0LWFjY2VudDogI2U4ZjdmZjtcbiRsaWdodC13YXJuaW5nOiAjZmVmNWU1O1xuJGxpZ2h0LWVycm9yOiAjZmRlZGU4O1xuJGxpZ2h0LXN1Y2Nlc3M6ICNlNmZmZmE7XG5cbi8vIGxheW91dFxuJGJveGVkV2lkdGg6IDMwMDBweDtcblxuJGJvcmRlci1yYWRpdXM6IDdweDtcblxuLy8gdGV4dCBjb2xvclxuJHRleHRQcmltYXJ5OiAjMmEzNTQ3O1xuJHRleHRTZWNvbmRhcnk6ICM2NjY7XG4kdGV4dFRlcnRpYXJ5OiAjMzMzO1xuXG4vLyBhZGRpdGlvbmFsIGNvbG9ycyBmb3IgY29tcG9uZW50c1xuJGxpZ2h0RXJyb3JCZzogI2ZmZWRlZjtcbiRsaWdodEJvcmRlcjogI2YwZjBmMDtcbiRsaWdodEdyYXk6ICNmNWY1ZjU7XG4kbGlnaHRHcmF5SG92ZXI6ICNmOWY5Zjk7XG4kbWVkaXVtR3JheTogI2RkZDtcbiRsaWdodE1lZGl1bUdyYXk6ICNlZWU7XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
      });
    }
  }
  return PocDownloadPdfComponent;
})();

/***/ }),

/***/ 2080:
/*!************************************************************************************************!*\
  !*** ./projects/gosuslugi/angular/src/app/modules/poc-download-pdf/poc-download-pdf.routes.ts ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   routes: () => (/* binding */ routes)
/* harmony export */ });
/* harmony import */ var _app_shared_guards_keycloak_auth_guard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app-shared/guards/keycloak-auth.guard */ 1837);
/* harmony import */ var _app_shared_guards_jasmine_groups_enum__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/guards/jasmine-groups.enum */ 4003);
/* harmony import */ var _app_shared_guards_gosuslugi_logged_in_guard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @app-shared/guards/gosuslugi-logged-in.guard */ 8656);
/* harmony import */ var _app_shared_guards_all_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @app-shared/guards/all.guard */ 8584);
/* harmony import */ var _poc_download_pdf_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./poc-download-pdf.component */ 1031);





const routes = [{
  path: '',
  pathMatch: 'full',
  component: _poc_download_pdf_component__WEBPACK_IMPORTED_MODULE_0__.PocDownloadPdfComponent,
  canActivate: [_app_shared_guards_all_guard__WEBPACK_IMPORTED_MODULE_1__["default"]],
  data: {
    roles: _app_shared_guards_jasmine_groups_enum__WEBPACK_IMPORTED_MODULE_2__.ALL_GROUPS_EXCEPT_USER_AND_OBSERVER,
    guards: [_app_shared_guards_keycloak_auth_guard__WEBPACK_IMPORTED_MODULE_3__.KeyCloakAuthGuard, _app_shared_guards_gosuslugi_logged_in_guard__WEBPACK_IMPORTED_MODULE_4__["default"]]
  }
}];

/***/ })

}]);
//# sourceMappingURL=80.js.map
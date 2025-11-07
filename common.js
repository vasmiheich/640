"use strict";
(self["webpackChunkgosuslugi"] = self["webpackChunkgosuslugi"] || []).push([[76],{

/***/ 8584:
/*!*********************************************************!*\
  !*** ./projects/shared-lib/src/lib/guards/all.guard.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AllGuard)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 5072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);



/**
 * https://stackoverflow.com/questions/40589878/multiple-canactivate-guards-all-run-when-first-fails
 */
let AllGuard = /*#__PURE__*/(() => {
  class AllGuard {
    constructor(injector) {
      this.injector = injector;
    }
    canActivate(route, state) {
      var _this = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        const guards = route.data['guards'] || [];
        if (Array.isArray(guards)) {
          for (const guardType of guards) {
            const guard = _this.injector.get(guardType);
            const result = yield guard.canActivate(route, state);
            if (result === false || result instanceof _angular_router__WEBPACK_IMPORTED_MODULE_1__.UrlTree) {
              return result;
            }
          }
        }
        return true;
      })();
    }
    static {
      this.ɵfac = function AllGuard_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || AllGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injector));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
        token: AllGuard,
        factory: AllGuard.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return AllGuard;
})();


/***/ }),

/***/ 8656:
/*!*************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/guards/gosuslugi-logged-in.guard.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GosuslugiLoggedInGuard)
/* harmony export */ });
/* harmony import */ var _app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @app-shared/services/gosuslugi.service */ 1219);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 6196);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 5072);





let GosuslugiLoggedInGuard = /*#__PURE__*/(() => {
  class GosuslugiLoggedInGuard {
    constructor(gosuslugiService, router) {
      this.gosuslugiService = gosuslugiService;
      this.router = router;
    }
    canActivate(route, state) {
      var _this = this;
      return (0,_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        try {
          const userData = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.firstValueFrom)(_this.gosuslugiService.getUserData());
          return !!userData?.email && !!userData?.formattedName;
        } catch (error) {
          console.error(error);
          yield _this.router.navigate(['gosuslugi-required']);
          return false;
        }
      })();
    }
    static {
      this.ɵfac = function GosuslugiLoggedInGuard_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || GosuslugiLoggedInGuard)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_app_shared_services_gosuslugi_service__WEBPACK_IMPORTED_MODULE_3__["default"]), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
        token: GosuslugiLoggedInGuard,
        factory: GosuslugiLoggedInGuard.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return GosuslugiLoggedInGuard;
})();


/***/ }),

/***/ 4003:
/*!*******************************************************************!*\
  !*** ./projects/shared-lib/src/lib/guards/jasmine-groups.enum.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ALL_GROUPS: () => (/* binding */ ALL_GROUPS),
/* harmony export */   ALL_GROUPS_EXCEPT_OBSERVER: () => (/* binding */ ALL_GROUPS_EXCEPT_OBSERVER),
/* harmony export */   ALL_GROUPS_EXCEPT_USER: () => (/* binding */ ALL_GROUPS_EXCEPT_USER),
/* harmony export */   ALL_GROUPS_EXCEPT_USER_AND_OBSERVER: () => (/* binding */ ALL_GROUPS_EXCEPT_USER_AND_OBSERVER),
/* harmony export */   JASMINE_GROUPS: () => (/* binding */ JASMINE_GROUPS),
/* harmony export */   JASMINE_GROUPS_SHORT_NAME: () => (/* binding */ JASMINE_GROUPS_SHORT_NAME)
/* harmony export */ });
const JASMINE_GROUP_PREFIX = 'corp.suek.ru/OAO SUEK/MSK/ГО/Groups';
var JASMINE_GROUPS_SHORT_NAME = /*#__PURE__*/function (JASMINE_GROUPS_SHORT_NAME) {
  JASMINE_GROUPS_SHORT_NAME["JASMINE_ADMIN"] = "JASMINE_ADMIN";
  JASMINE_GROUPS_SHORT_NAME["JASMINE_OBSERVER"] = "JASMINE_OBSERVER";
  JASMINE_GROUPS_SHORT_NAME["JASMINE_MANAGER"] = "JASMINE_MANAGER";
  JASMINE_GROUPS_SHORT_NAME["JASMINE_USER"] = "JASMINE_USER";
  return JASMINE_GROUPS_SHORT_NAME;
}(JASMINE_GROUPS_SHORT_NAME || {});
var JASMINE_GROUPS = /*#__PURE__*/function (JASMINE_GROUPS) {
  JASMINE_GROUPS["JASMINE_ADMIN"] = "corp.suek.ru/OAO SUEK/MSK/\u0413\u041E/Groups/JASMINE_ADMIN";
  JASMINE_GROUPS["JASMINE_OBSERVER"] = "corp.suek.ru/OAO SUEK/MSK/\u0413\u041E/Groups/JASMINE_OBSERVER";
  JASMINE_GROUPS["JASMINE_MANAGER"] = "corp.suek.ru/OAO SUEK/MSK/\u0413\u041E/Groups/JASMINE_MANAGER";
  JASMINE_GROUPS["JASMINE_USER"] = "corp.suek.ru/OAO SUEK/MSK/\u0413\u041E/Groups/JASMINE_USER";
  return JASMINE_GROUPS;
}(JASMINE_GROUPS || {});
const ALL_GROUPS = [JASMINE_GROUPS.JASMINE_ADMIN, JASMINE_GROUPS.JASMINE_OBSERVER, JASMINE_GROUPS.JASMINE_MANAGER, JASMINE_GROUPS.JASMINE_USER];
const ALL_GROUPS_EXCEPT_USER = ALL_GROUPS.filter(group => group !== JASMINE_GROUPS.JASMINE_USER);
const ALL_GROUPS_EXCEPT_OBSERVER = ALL_GROUPS.filter(group => group !== JASMINE_GROUPS.JASMINE_OBSERVER);
const ALL_GROUPS_EXCEPT_USER_AND_OBSERVER = ALL_GROUPS.filter(group => [JASMINE_GROUPS.JASMINE_USER, JASMINE_GROUPS.JASMINE_OBSERVER].indexOf(group) === -1);

/***/ }),

/***/ 1947:
/*!**********************************************************************************!*\
  !*** ./projects/shared-lib/src/lib/services/gosuslugi-data-transform.service.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GosuslugiDataTransformService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 6443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 7580);


let GosuslugiDataTransformService = /*#__PURE__*/(() => {
  class GosuslugiDataTransformService {
    getFileDownloadLink(file) {
      const match = (file?.link || '').match(/^[a-z]+:\/\/[\d]+\/([\d]+)\/([a-z\d-_\\.]+)\/([\d]+)$/i);
      if (!match || !Array.isArray(match) || !match[1] || !match[2] || !match[3]) {
        return null;
      }
      const queryParamsString = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams({
        fromObject: {
          zipWithSign: false,
          mnemonic: match[2]
        }
      }).toString();
      return `https://www.gosuslugi.ru/api/storage/v1/files/${match[1]}/${match[3]}/download?${queryParamsString}`;
    }
    static {
      this.ɵfac = function GosuslugiDataTransformService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || GosuslugiDataTransformService)();
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
        token: GosuslugiDataTransformService,
        factory: GosuslugiDataTransformService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return GosuslugiDataTransformService;
})();


/***/ }),

/***/ 1219:
/*!*******************************************************************!*\
  !*** ./projects/shared-lib/src/lib/services/gosuslugi.service.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ GosuslugiService)
/* harmony export */ });
/* harmony import */ var _app_shared_services_gosuslugi_data_transform_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @app-shared/services/gosuslugi-data-transform.service */ 1947);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 7580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 6443);



let GosuslugiService = /*#__PURE__*/(() => {
  class GosuslugiService {
    constructor(httpClient, gosuslugiDataTransformService) {
      this.httpClient = httpClient;
      this.gosuslugiDataTransformService = gosuslugiDataTransformService;
      this.baseUri = 'https://www.gosuslugi.ru/api/lk/v1';
    }
    getUserData() {
      return this.httpClient.get(`${this.baseUri}/users/data`, {
        params: {
          ...this.getCommonParams()
        }
      });
    }
    getFeed(searchTerm = undefined) {
      // https://www.gosuslugi.ru/api/lk/v1/feeds/?unread=false&isArchive=false&isHide=&types=ORDER,EQUEUE,APPEAL,CLAIM,COMPLEX_ORDER,SIGN,LICENSING,LICENSING_APPEAL&pageSize=10&status=&startDate=&lastFeedId=&lastFeedDate=&q=&_=0.617137542855651
      return this.httpClient.get(`${this.baseUri}/feeds`, {
        params: {
          ...this.getCommonParams(),
          unread: false,
          isArchive: false,
          isHide: false,
          types: 'ORDER,EQUEUE,APPEAL,CLAIM,COMPLEX_ORDER,SIGN,LICENSING,LICENSING_APPEAL',
          pageSize: 64,
          q: searchTerm || ''
        }
      });
    }
    getFeedItem(feedItemId) {
      return this.httpClient.get(`${this.baseUri}/feeds/${feedItemId}`, {
        params: {
          ...this.getCommonParams()
        }
      });
    }
    downloadFeedItemFile(file) {
      const link = this.gosuslugiDataTransformService.getFileDownloadLink(file);
      if (!link) {
        throw new Error('No download link found for this feed');
      }
      return this.httpClient.get(link, {
        responseType: 'blob',
        params: {
          ...this.getCommonParams()
        }
      });
    }
    getCommonParams() {
      return {
        _: Math.random()
      };
    }
    static {
      this.ɵfac = function GosuslugiService_Factory(__ngFactoryType__) {
        return new (__ngFactoryType__ || GosuslugiService)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵinject"](_app_shared_services_gosuslugi_data_transform_service__WEBPACK_IMPORTED_MODULE_2__["default"]));
      };
    }
    static {
      this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjectable"]({
        token: GosuslugiService,
        factory: GosuslugiService.ɵfac,
        providedIn: 'root'
      });
    }
  }
  return GosuslugiService;
})();


/***/ }),

/***/ 6196:
/*!***************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/firstValueFrom.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   firstValueFrom: () => (/* binding */ firstValueFrom)
/* harmony export */ });
/* harmony import */ var _util_EmptyError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./util/EmptyError */ 3335);
/* harmony import */ var _Subscriber__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Subscriber */ 9285);


function firstValueFrom(source, config) {
  const hasConfig = typeof config === 'object';
  return new Promise((resolve, reject) => {
    const subscriber = new _Subscriber__WEBPACK_IMPORTED_MODULE_0__.SafeSubscriber({
      next: value => {
        resolve(value);
        subscriber.unsubscribe();
      },
      error: reject,
      complete: () => {
        if (hasConfig) {
          resolve(config.defaultValue);
        } else {
          reject(new _util_EmptyError__WEBPACK_IMPORTED_MODULE_1__.EmptyError());
        }
      }
    });
    source.subscribe(subscriber);
  });
}

/***/ })

}]);
//# sourceMappingURL=common.js.map
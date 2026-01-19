import {
  CommonModule,
  NgTemplateOutlet
} from "./chunk-YIYQZWZL.js";
import {
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  ComponentFactoryResolver$1,
  Directive,
  EventEmitter,
  Host,
  HostListener,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  Output,
  TemplateRef,
  ViewContainerRef,
  setClassMetadata,
  ɵɵNgOnChangesFeature,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelementContainer,
  ɵɵinject,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtemplate
} from "./chunk-7QGL4YRW.js";
import "./chunk-WI6LBH4V.js";
import "./chunk-BQTYKBYB.js";
import {
  Subject,
  takeUntil
} from "./chunk-KDOJNZN6.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-STUZPFMT.js";

// node_modules/@sweetalert2/ngx-sweetalert2/fesm2020/sweetalert2-ngx-sweetalert2.mjs
function SwalPortalComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    ɵɵelementContainer(0);
  }
}
var swalProviderToken = new InjectionToken("@sweetalert2/ngx-sweetalert2#swalProvider");
var fireOnInitToken = new InjectionToken("@sweetalert2/ngx-sweetalert2#fireOnInit");
var dismissOnDestroyToken = new InjectionToken("@sweetalert2/ngx-sweetalert2#dismissOnDestroy");
var SweetAlert2LoaderService = class {
  // Using any because Angular metadata generator does not understand a pure TS type here
  constructor(swalProvider) {
    this.swalProvider = swalProvider;
  }
  get swal() {
    if (!this.swalPromiseCache) {
      this.preloadSweetAlertLibrary();
    }
    return this.swalPromiseCache;
  }
  preloadSweetAlertLibrary() {
    if (this.swalPromiseCache)
      return;
    const libPromise = isLoader(this.swalProvider) ? this.swalProvider() : Promise.resolve(this.swalProvider);
    this.swalPromiseCache = libPromise.then((value) => isDefaultExport(value) ? value : value.default);
    function isLoader(value) {
      return typeof value === "function" && value.version === void 0;
    }
    function isDefaultExport(value) {
      return typeof value === "function";
    }
  }
};
SweetAlert2LoaderService.ɵfac = function SweetAlert2LoaderService_Factory(t) {
  return new (t || SweetAlert2LoaderService)(ɵɵinject(swalProviderToken));
};
SweetAlert2LoaderService.ɵprov = ɵɵdefineInjectable({
  token: SweetAlert2LoaderService,
  factory: SweetAlert2LoaderService.ɵfac
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SweetAlert2LoaderService, [{
    type: Injectable
  }], function() {
    return [{
      type: void 0,
      decorators: [{
        type: Inject,
        args: [swalProviderToken]
      }]
    }];
  }, null);
})();
var SwalComponent = class {
  constructor(sweetAlert2Loader, moduleLevelFireOnInit, moduleLevelDismissOnDestroy) {
    this.sweetAlert2Loader = sweetAlert2Loader;
    this.moduleLevelFireOnInit = moduleLevelFireOnInit;
    this.moduleLevelDismissOnDestroy = moduleLevelDismissOnDestroy;
    this.willOpen = new EventEmitter();
    this.didOpen = new EventEmitter();
    this.didRender = new EventEmitter();
    this.willClose = new EventEmitter();
    this.didClose = new EventEmitter();
    this.didDestroy = new EventEmitter();
    this.confirm = new EventEmitter();
    this.deny = new EventEmitter();
    this.dismiss = new EventEmitter();
    this.touchedProps = /* @__PURE__ */ new Set();
    this.markTouched = this.touchedProps.add.bind(this.touchedProps);
    this.isCurrentlyShown = false;
  }
  /**
   * An object of SweetAlert2 native options, useful if:
   *  - you don't want to use the @Inputs for practical/philosophical reasons ;
   *  - there are missing @Inputs because ngx-sweetalert2 isn't up-to-date with SweetAlert2's latest changes.
   *
   * /!\ Please note that setting this property does NOT erase what has been set before unless you specify the
   *     previous properties you want to erase again.
   *     Ie. setting { title: 'Title' } and then { text: 'Text' } will give { title: 'Title', text: 'Text' }.
   *
   * /!\ Be aware that the options defined in this object will override the @Inputs of the same name.
   */
  set swalOptions(options) {
    Object.assign(this, options);
    const touchedKeys = Object.keys(options);
    touchedKeys.forEach(this.markTouched);
  }
  /**
   * Computes the options object that will get passed to SweetAlert2.
   * Only the properties that have been set at least once on this component will be returned.
   * Mostly for internal usage.
   */
  get swalOptions() {
    return [...this.touchedProps].reduce((obj, key) => __spreadProps(__spreadValues({}, obj), {
      [key]: this[key]
    }), {});
  }
  set swalVisible(visible) {
    visible ? this.fire() : this.close();
  }
  get swalVisible() {
    return this.isCurrentlyShown;
  }
  /**
   * Angular lifecycle hook.
   * Asks the SweetAlert2 loader service to preload the SweetAlert2 library, so it begins to be loaded only if there
   * is a <swal> component somewhere, and is probably fully loaded when the modal has to be displayed,
   * causing no delay.
   */
  ngOnInit() {
    this.sweetAlert2Loader.preloadSweetAlertLibrary();
  }
  /**
   * Angular lifecycle hook.
   * Fires the modal, if the component or module is configured to do so.
   */
  ngAfterViewInit() {
    const fireOnInit = this.swalFireOnInit === void 0 ? this.moduleLevelFireOnInit : this.swalFireOnInit;
    fireOnInit && this.fire();
  }
  /**
   * Angular lifecycle hook.
   * Updates the SweetAlert options, and if the modal is opened, asks SweetAlert to render it again.
   */
  ngOnChanges(changes) {
    Object.keys(changes).filter((key) => !key.startsWith("swal")).forEach(this.markTouched);
    void this.update();
  }
  /**
   * Angular lifecycle hook.
   * Closes the SweetAlert when the component is destroyed.
   */
  ngOnDestroy() {
    const dismissOnDestroy = this.swalDismissOnDestroy === void 0 ? this.moduleLevelDismissOnDestroy : this.swalDismissOnDestroy;
    dismissOnDestroy && this.close();
  }
  /**
   * Shows the SweetAlert.
   *
   * Returns the SweetAlert2 promise for convenience and use in code behind templates.
   * Otherwise, (confirm)="myHandler($event)" and (dismiss)="myHandler($event)" can be used in templates.
   */
  fire() {
    return __async(this, null, function* () {
      const swal = yield this.sweetAlert2Loader.swal;
      const userOptions = this.swalOptions;
      const options = __spreadProps(__spreadValues({}, userOptions), {
        //=> Handle modal lifecycle events
        willOpen: composeHook(userOptions.willOpen, (modalElement) => {
          this.willOpen.emit({
            modalElement
          });
        }),
        didOpen: composeHook(userOptions.didOpen, (modalElement) => {
          this.isCurrentlyShown = true;
          this.didOpen.emit({
            modalElement
          });
        }),
        didRender: composeHook(userOptions.didRender, (modalElement) => {
          this.didRender.emit({
            modalElement
          });
        }),
        willClose: composeHook(userOptions.willClose, (modalElement) => {
          this.isCurrentlyShown = false;
          this.willClose.emit({
            modalElement
          });
        }),
        didClose: composeHook(userOptions.didClose, () => {
          this.didClose.emit();
        }),
        didDestroy: composeHook(userOptions.didDestroy, () => {
          this.didDestroy.emit();
        })
      });
      const result = yield swal.fire(options);
      switch (true) {
        case result.isConfirmed:
          this.confirm.emit(result.value);
          break;
        case result.isDenied:
          this.deny.emit();
          break;
        case result.isDismissed:
          this.dismiss.emit(result.dismiss);
          break;
      }
      return result;
      function composeHook(userHook, libHook) {
        return (...args) => (libHook(...args), userHook?.(...args));
      }
    });
  }
  /**
   * Closes the modal, if opened.
   *
   * @param result The value that the modal will resolve with, triggering either (confirm), (deny) or (dismiss).
   *               If the argument is not passed, it is (dismiss) that will emit an `undefined` reason.
   *               {@see Swal.close}.
   */
  close(result) {
    return __async(this, null, function* () {
      if (!this.isCurrentlyShown)
        return;
      const swal = yield this.sweetAlert2Loader.swal;
      swal.close(result);
    });
  }
  /**
   * Updates SweetAlert2 options while the modal is opened, causing the modal to re-render.
   * If the modal is not opened, the component options will simply be updated and that's it.
   *
   * /!\ Please note that not all SweetAlert2 options are updatable while the modal is opened.
   *
   * @param options
   */
  update(options) {
    return __async(this, null, function* () {
      if (options) {
        this.swalOptions = options;
      }
      if (!this.isCurrentlyShown)
        return;
      const swal = yield this.sweetAlert2Loader.swal;
      const allOptions = this.swalOptions;
      const updatableOptions = Object.keys(allOptions).filter(swal.isUpdatableParameter).reduce((obj, key) => __spreadProps(__spreadValues({}, obj), {
        [key]: allOptions[key]
      }), {});
      swal.update(updatableOptions);
    });
  }
};
SwalComponent.ɵfac = function SwalComponent_Factory(t) {
  return new (t || SwalComponent)(ɵɵdirectiveInject(SweetAlert2LoaderService), ɵɵdirectiveInject(fireOnInitToken), ɵɵdirectiveInject(dismissOnDestroyToken));
};
SwalComponent.ɵcmp = ɵɵdefineComponent({
  type: SwalComponent,
  selectors: [["swal"]],
  inputs: {
    title: "title",
    titleText: "titleText",
    text: "text",
    html: "html",
    footer: "footer",
    icon: "icon",
    iconColor: "iconColor",
    iconHtml: "iconHtml",
    backdrop: "backdrop",
    toast: "toast",
    target: "target",
    input: "input",
    width: "width",
    padding: "padding",
    background: "background",
    position: "position",
    grow: "grow",
    showClass: "showClass",
    hideClass: "hideClass",
    customClass: "customClass",
    timer: "timer",
    timerProgressBar: "timerProgressBar",
    heightAuto: "heightAuto",
    allowOutsideClick: "allowOutsideClick",
    allowEscapeKey: "allowEscapeKey",
    allowEnterKey: "allowEnterKey",
    stopKeydownPropagation: "stopKeydownPropagation",
    keydownListenerCapture: "keydownListenerCapture",
    showConfirmButton: "showConfirmButton",
    showDenyButton: "showDenyButton",
    showCancelButton: "showCancelButton",
    confirmButtonText: "confirmButtonText",
    denyButtonText: "denyButtonText",
    cancelButtonText: "cancelButtonText",
    confirmButtonColor: "confirmButtonColor",
    denyButtonColor: "denyButtonColor",
    cancelButtonColor: "cancelButtonColor",
    confirmButtonAriaLabel: "confirmButtonAriaLabel",
    denyButtonAriaLabel: "denyButtonAriaLabel",
    cancelButtonAriaLabel: "cancelButtonAriaLabel",
    buttonsStyling: "buttonsStyling",
    reverseButtons: "reverseButtons",
    focusConfirm: "focusConfirm",
    focusDeny: "focusDeny",
    focusCancel: "focusCancel",
    showCloseButton: "showCloseButton",
    closeButtonHtml: "closeButtonHtml",
    closeButtonAriaLabel: "closeButtonAriaLabel",
    loaderHtml: "loaderHtml",
    showLoaderOnConfirm: "showLoaderOnConfirm",
    preConfirm: "preConfirm",
    preDeny: "preDeny",
    imageUrl: "imageUrl",
    imageWidth: "imageWidth",
    imageHeight: "imageHeight",
    imageAlt: "imageAlt",
    inputLabel: "inputLabel",
    inputPlaceholder: "inputPlaceholder",
    inputValue: "inputValue",
    inputOptions: "inputOptions",
    inputAutoTrim: "inputAutoTrim",
    inputAttributes: "inputAttributes",
    inputValidator: "inputValidator",
    returnInputValueOnDeny: "returnInputValueOnDeny",
    validationMessage: "validationMessage",
    progressSteps: "progressSteps",
    currentProgressStep: "currentProgressStep",
    progressStepsDistance: "progressStepsDistance",
    scrollbarPadding: "scrollbarPadding",
    swalOptions: "swalOptions",
    swalFireOnInit: "swalFireOnInit",
    swalDismissOnDestroy: "swalDismissOnDestroy",
    swalVisible: "swalVisible"
  },
  outputs: {
    willOpen: "willOpen",
    didOpen: "didOpen",
    didRender: "didRender",
    willClose: "willClose",
    didClose: "didClose",
    didDestroy: "didDestroy",
    confirm: "confirm",
    deny: "deny",
    dismiss: "dismiss"
  },
  features: [ɵɵNgOnChangesFeature],
  decls: 0,
  vars: 0,
  template: function SwalComponent_Template(rf, ctx) {
  },
  encapsulation: 2,
  changeDetection: 0
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwalComponent, [{
    type: Component,
    args: [{
      selector: "swal",
      template: "",
      changeDetection: ChangeDetectionStrategy.OnPush
    }]
  }], function() {
    return [{
      type: SweetAlert2LoaderService
    }, {
      type: void 0,
      decorators: [{
        type: Inject,
        args: [fireOnInitToken]
      }]
    }, {
      type: void 0,
      decorators: [{
        type: Inject,
        args: [dismissOnDestroyToken]
      }]
    }];
  }, {
    title: [{
      type: Input
    }],
    titleText: [{
      type: Input
    }],
    text: [{
      type: Input
    }],
    html: [{
      type: Input
    }],
    footer: [{
      type: Input
    }],
    icon: [{
      type: Input
    }],
    iconColor: [{
      type: Input
    }],
    iconHtml: [{
      type: Input
    }],
    backdrop: [{
      type: Input
    }],
    toast: [{
      type: Input
    }],
    target: [{
      type: Input
    }],
    input: [{
      type: Input
    }],
    width: [{
      type: Input
    }],
    padding: [{
      type: Input
    }],
    background: [{
      type: Input
    }],
    position: [{
      type: Input
    }],
    grow: [{
      type: Input
    }],
    showClass: [{
      type: Input
    }],
    hideClass: [{
      type: Input
    }],
    customClass: [{
      type: Input
    }],
    timer: [{
      type: Input
    }],
    timerProgressBar: [{
      type: Input
    }],
    heightAuto: [{
      type: Input
    }],
    allowOutsideClick: [{
      type: Input
    }],
    allowEscapeKey: [{
      type: Input
    }],
    allowEnterKey: [{
      type: Input
    }],
    stopKeydownPropagation: [{
      type: Input
    }],
    keydownListenerCapture: [{
      type: Input
    }],
    showConfirmButton: [{
      type: Input
    }],
    showDenyButton: [{
      type: Input
    }],
    showCancelButton: [{
      type: Input
    }],
    confirmButtonText: [{
      type: Input
    }],
    denyButtonText: [{
      type: Input
    }],
    cancelButtonText: [{
      type: Input
    }],
    confirmButtonColor: [{
      type: Input
    }],
    denyButtonColor: [{
      type: Input
    }],
    cancelButtonColor: [{
      type: Input
    }],
    confirmButtonAriaLabel: [{
      type: Input
    }],
    denyButtonAriaLabel: [{
      type: Input
    }],
    cancelButtonAriaLabel: [{
      type: Input
    }],
    buttonsStyling: [{
      type: Input
    }],
    reverseButtons: [{
      type: Input
    }],
    focusConfirm: [{
      type: Input
    }],
    focusDeny: [{
      type: Input
    }],
    focusCancel: [{
      type: Input
    }],
    showCloseButton: [{
      type: Input
    }],
    closeButtonHtml: [{
      type: Input
    }],
    closeButtonAriaLabel: [{
      type: Input
    }],
    loaderHtml: [{
      type: Input
    }],
    showLoaderOnConfirm: [{
      type: Input
    }],
    preConfirm: [{
      type: Input
    }],
    preDeny: [{
      type: Input
    }],
    imageUrl: [{
      type: Input
    }],
    imageWidth: [{
      type: Input
    }],
    imageHeight: [{
      type: Input
    }],
    imageAlt: [{
      type: Input
    }],
    inputLabel: [{
      type: Input
    }],
    inputPlaceholder: [{
      type: Input
    }],
    inputValue: [{
      type: Input
    }],
    inputOptions: [{
      type: Input
    }],
    inputAutoTrim: [{
      type: Input
    }],
    inputAttributes: [{
      type: Input
    }],
    inputValidator: [{
      type: Input
    }],
    returnInputValueOnDeny: [{
      type: Input
    }],
    validationMessage: [{
      type: Input
    }],
    progressSteps: [{
      type: Input
    }],
    currentProgressStep: [{
      type: Input
    }],
    progressStepsDistance: [{
      type: Input
    }],
    scrollbarPadding: [{
      type: Input
    }],
    swalOptions: [{
      type: Input
    }],
    swalFireOnInit: [{
      type: Input
    }],
    swalDismissOnDestroy: [{
      type: Input
    }],
    swalVisible: [{
      type: Input
    }],
    willOpen: [{
      type: Output
    }],
    didOpen: [{
      type: Output
    }],
    didRender: [{
      type: Output
    }],
    willClose: [{
      type: Output
    }],
    didClose: [{
      type: Output
    }],
    didDestroy: [{
      type: Output
    }],
    confirm: [{
      type: Output
    }],
    deny: [{
      type: Output
    }],
    dismiss: [{
      type: Output
    }]
  });
})();
var SwalDirective = class {
  constructor(viewContainerRef, resolver) {
    this.viewContainerRef = viewContainerRef;
    this.resolver = resolver;
    this.confirm = new EventEmitter();
    this.deny = new EventEmitter();
    this.dismiss = new EventEmitter();
  }
  /**
   * SweetAlert2 options or a SwalComponent instance.
   * See the class doc block for more informations.
   */
  set swal(options) {
    if (options instanceof SwalComponent) {
      this.swalInstance = options;
    } else if (isArrayOptions(options)) {
      this.swalOptions = {};
      [this.swalOptions.title, this.swalOptions.text, this.swalOptions.icon] = options;
    } else {
      this.swalOptions = options;
    }
    function isArrayOptions(value) {
      return Array.isArray(options);
    }
  }
  /**
   * OnInit lifecycle handler.
   * Creates a SwalComponent instance if the user didn't provided one and binds on that component (confirm),
   * (deny) and (dismiss) outputs to reemit on the directive.
   */
  ngOnInit() {
    if (!this.swalInstance) {
      const factory = this.resolver.resolveComponentFactory(SwalComponent);
      this.swalRef = this.viewContainerRef.createComponent(factory);
      this.swalInstance = this.swalRef.instance;
    }
  }
  /**
   * OnDestroy lifecycle handler.
   * Destroys the dynamically-created SwalComponent.
   */
  ngOnDestroy() {
    if (this.swalRef) {
      this.swalRef.destroy();
    }
  }
  /**
   * Click handler.
   * The directive listens for onclick events on its host element.
   * When this happens, it shows the <swal> attached to this directive.
   */
  onClick(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
    if (!this.swalInstance)
      return;
    if (this.swalOptions) {
      this.swalInstance.swalOptions = this.swalOptions;
    }
    const swalClosed = new Subject();
    this.swalInstance.confirm.asObservable().pipe(takeUntil(swalClosed)).subscribe((v) => this.confirm.emit(v));
    this.swalInstance.deny.asObservable().pipe(takeUntil(swalClosed)).subscribe((v) => this.deny.emit(v));
    this.swalInstance.dismiss.asObservable().pipe(takeUntil(swalClosed)).subscribe((v) => this.dismiss.emit(v));
    this.swalInstance.fire().then(() => swalClosed.next());
  }
};
SwalDirective.ɵfac = function SwalDirective_Factory(t) {
  return new (t || SwalDirective)(ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentFactoryResolver$1));
};
SwalDirective.ɵdir = ɵɵdefineDirective({
  type: SwalDirective,
  selectors: [["", "swal", ""]],
  hostBindings: function SwalDirective_HostBindings(rf, ctx) {
    if (rf & 1) {
      ɵɵlistener("click", function SwalDirective_click_HostBindingHandler($event) {
        return ctx.onClick($event);
      });
    }
  },
  inputs: {
    swal: "swal"
  },
  outputs: {
    confirm: "confirm",
    deny: "deny",
    dismiss: "dismiss"
  }
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwalDirective, [{
    type: Directive,
    args: [{
      selector: "[swal]"
    }]
  }], function() {
    return [{
      type: ViewContainerRef
    }, {
      type: ComponentFactoryResolver$1
    }];
  }, {
    swal: [{
      type: Input
    }],
    confirm: [{
      type: Output
    }],
    deny: [{
      type: Output
    }],
    dismiss: [{
      type: Output
    }],
    onClick: [{
      type: HostListener,
      args: ["click", ["$event"]]
    }]
  });
})();
var SwalPortalComponent = class {
  constructor() {
    this.template = null;
  }
};
SwalPortalComponent.ɵfac = function SwalPortalComponent_Factory(t) {
  return new (t || SwalPortalComponent)();
};
SwalPortalComponent.ɵcmp = ɵɵdefineComponent({
  type: SwalPortalComponent,
  selectors: [["swal-portal"]],
  inputs: {
    template: "template"
  },
  decls: 1,
  vars: 1,
  consts: [[4, "ngTemplateOutlet"]],
  template: function SwalPortalComponent_Template(rf, ctx) {
    if (rf & 1) {
      ɵɵtemplate(0, SwalPortalComponent_ng_container_0_Template, 1, 0, "ng-container", 0);
    }
    if (rf & 2) {
      ɵɵproperty("ngTemplateOutlet", ctx.template);
    }
  },
  dependencies: [NgTemplateOutlet],
  encapsulation: 2,
  changeDetection: 0
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwalPortalComponent, [{
    type: Component,
    args: [{
      selector: "swal-portal",
      template: '<ng-container *ngTemplateOutlet="template"></ng-container>',
      changeDetection: ChangeDetectionStrategy.OnPush
    }]
  }], null, {
    template: [{
      type: Input
    }]
  });
})();
var SwalPortalTargets = class {
  constructor() {
    this.closeButton = {
      element: (swal) => swal.getCloseButton(),
      options: {
        showCloseButton: true
      }
    };
    this.title = {
      element: (swal) => swal.getTitle(),
      // Empty text that will never be shown but necessary so SweetAlert2 makes the div visible.
      options: {
        title: " "
      }
    };
    this.content = {
      element: (swal) => swal.getHtmlContainer(),
      // Empty text that will never be shown but necessary so SweetAlert2 makes the div visible.
      options: {
        text: " "
      }
    };
    this.actions = {
      element: (swal) => swal.getActions(),
      // The button will never exist, but SweetAlert2 shows the actions block only if there is at least one button.
      options: {
        showConfirmButton: true
      }
    };
    this.confirmButton = {
      element: (swal) => swal.getConfirmButton(),
      options: {
        showConfirmButton: true
      }
    };
    this.denyButton = {
      element: (swal) => swal.getDenyButton(),
      options: {
        showDenyButton: true
      }
    };
    this.cancelButton = {
      element: (swal) => swal.getCancelButton(),
      options: {
        showCancelButton: true
      }
    };
    this.footer = {
      element: (swal) => swal.getFooter(),
      // Empty text that will never be shown but necessary so SweetAlert2 makes the div visible.
      options: {
        footer: " "
      }
    };
  }
};
SwalPortalTargets.ɵfac = function SwalPortalTargets_Factory(t) {
  return new (t || SwalPortalTargets)();
};
SwalPortalTargets.ɵprov = ɵɵdefineInjectable({
  token: SwalPortalTargets,
  factory: SwalPortalTargets.ɵfac,
  providedIn: "root"
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwalPortalTargets, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
var SwalPortalDirective = class {
  constructor(resolver, injector, app, templateRef, sweetAlert2Loader, swalTargets, swalComponent) {
    this.resolver = resolver;
    this.injector = injector;
    this.app = app;
    this.templateRef = templateRef;
    this.sweetAlert2Loader = sweetAlert2Loader;
    this.swalTargets = swalTargets;
    this.swalComponent = swalComponent;
    this.destroyed = new Subject();
  }
  /**
   * Subscribes to the the SweetAlert appearance/disappearance events to create/destroy the SwalPortalComponent
   * that will receive the consumer's template.
   */
  ngOnInit() {
    this.target = this.target || this.swalTargets.content;
    void this.swalComponent.update(this.target.options);
    this.swalComponent.didRender.pipe(takeUntil(this.destroyed)).subscribe(this.didRenderHook.bind(this));
    this.swalComponent.willOpen.pipe(takeUntil(this.destroyed)).subscribe(this.willOpenHook.bind(this));
    this.swalComponent.didDestroy.pipe(takeUntil(this.destroyed)).subscribe(this.didDestroyHook.bind(this));
  }
  /**
   * Signal any {@link destroyed} consumer that this is over, so they can unsubscribe from the
   * parent SwalComponent events.
   */
  ngOnDestroy() {
    this.destroyed.next();
  }
  /**
   * This didRender hook runs 1..n times (per modal instance), just before the modal is shown (and also before the
   * {@link willOpenHook}), or after Swal.update() is called.
   * This is a good place to render, or re-render, our portal contents.
   */
  didRenderHook() {
    return __async(this, null, function* () {
      if (!this.portalComponentRef) {
        this.portalComponentRef = this.createPortalComponent();
      }
      const swal = yield this.sweetAlert2Loader.swal;
      const targetEl = this.target.element(swal);
      if (!targetEl)
        return;
      while (targetEl.firstChild) {
        targetEl.removeChild(targetEl.firstChild);
      }
      targetEl.appendChild(this.portalComponentRef.location.nativeElement);
    });
  }
  /**
   * This willOpen hook runs once (per modal instance), just before the modal is shown on the screen.
   * This is a good place to declare our detached view to the Angular app.
   */
  willOpenHook() {
    if (!this.portalComponentRef)
      return;
    this.app.attachView(this.portalComponentRef.hostView);
  }
  /**
   * This didDestroy hook runs once (per modal instance), just after the modal closing animation terminated.
   * This is a good place to detach and destroy our content, that is not visible anymore.
   */
  didDestroyHook() {
    if (!this.portalComponentRef)
      return;
    this.app.detachView(this.portalComponentRef.hostView);
    this.portalComponentRef.destroy();
    this.portalComponentRef = void 0;
  }
  /**
   * Creates the {@link SwalPortalComponent} and gives it the customer's template ref.
   */
  createPortalComponent() {
    const factory = this.resolver.resolveComponentFactory(SwalPortalComponent);
    const componentRef = factory.create(this.injector, []);
    componentRef.instance.template = this.templateRef;
    return componentRef;
  }
};
SwalPortalDirective.ɵfac = function SwalPortalDirective_Factory(t) {
  return new (t || SwalPortalDirective)(ɵɵdirectiveInject(ComponentFactoryResolver$1), ɵɵdirectiveInject(Injector), ɵɵdirectiveInject(ApplicationRef), ɵɵdirectiveInject(TemplateRef), ɵɵdirectiveInject(SweetAlert2LoaderService), ɵɵdirectiveInject(SwalPortalTargets), ɵɵdirectiveInject(SwalComponent, 1));
};
SwalPortalDirective.ɵdir = ɵɵdefineDirective({
  type: SwalPortalDirective,
  selectors: [["", "swalPortal", ""]],
  inputs: {
    target: ["swalPortal", "target"]
  }
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwalPortalDirective, [{
    type: Directive,
    args: [{
      selector: "[swalPortal]"
    }]
  }], function() {
    return [{
      type: ComponentFactoryResolver$1
    }, {
      type: Injector
    }, {
      type: ApplicationRef
    }, {
      type: TemplateRef
    }, {
      type: SweetAlert2LoaderService
    }, {
      type: SwalPortalTargets
    }, {
      type: SwalComponent,
      decorators: [{
        type: Host
      }]
    }];
  }, {
    target: [{
      type: Input,
      args: ["swalPortal"]
    }]
  });
})();
function provideDefaultSwal() {
  return import("./sweetalert2.js");
}
var SweetAlert2Module = class _SweetAlert2Module {
  static forRoot(options = {}) {
    return {
      ngModule: _SweetAlert2Module,
      providers: [SweetAlert2LoaderService, {
        provide: swalProviderToken,
        useValue: options.provideSwal || provideDefaultSwal
      }, {
        provide: fireOnInitToken,
        useValue: options.fireOnInit || false
      }, {
        provide: dismissOnDestroyToken,
        useValue: options.dismissOnDestroy || true
      }]
    };
  }
  static forChild(options = {}) {
    return {
      ngModule: _SweetAlert2Module,
      providers: [...options.provideSwal ? [SweetAlert2LoaderService, {
        provide: swalProviderToken,
        useValue: options.provideSwal
      }] : [], ...options.fireOnInit !== void 0 ? [{
        provide: fireOnInitToken,
        useValue: options.fireOnInit
      }] : [], ...options.dismissOnDestroy !== void 0 ? [{
        provide: dismissOnDestroyToken,
        useValue: options.dismissOnDestroy
      }] : []]
    };
  }
};
SweetAlert2Module.ɵfac = function SweetAlert2Module_Factory(t) {
  return new (t || SweetAlert2Module)();
};
SweetAlert2Module.ɵmod = ɵɵdefineNgModule({
  type: SweetAlert2Module,
  declarations: [SwalDirective, SwalComponent, SwalPortalDirective, SwalPortalComponent],
  imports: [CommonModule],
  exports: [SwalComponent, SwalPortalDirective, SwalDirective]
});
SweetAlert2Module.ɵinj = ɵɵdefineInjector({
  imports: [CommonModule]
});
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SweetAlert2Module, [{
    type: NgModule,
    args: [{
      declarations: [SwalDirective, SwalComponent, SwalPortalDirective, SwalPortalComponent],
      imports: [CommonModule],
      exports: [SwalComponent, SwalPortalDirective, SwalDirective]
    }]
  }], null, null);
})();
export {
  SwalComponent,
  SwalDirective,
  SwalPortalDirective,
  SwalPortalTargets,
  SweetAlert2LoaderService,
  SweetAlert2Module
};
//# sourceMappingURL=@sweetalert2_ngx-sweetalert2.js.map

import {
  DOCUMENT
} from "./chunk-YIYQZWZL.js";
import {
  Directive,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  NgZone,
  Output,
  afterNextRender,
  inject,
  setClassMetadata,
  ɵɵInheritDefinitionFeature,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵdefineDirective,
  ɵɵdirectiveInject,
  ɵɵgetInheritedFactory
} from "./chunk-7QGL4YRW.js";
import "./chunk-BQTYKBYB.js";
import "./chunk-WI6LBH4V.js";
import "./chunk-KDOJNZN6.js";
import "./chunk-STUZPFMT.js";

// node_modules/ng-click-outside2/fesm2022/ng-click-outside2.mjs
var NgClickOutsideExcludeToken = class {
};
var _NgClickOutsideExcludeDirective = class _NgClickOutsideExcludeDirective extends NgClickOutsideExcludeToken {
  constructor() {
    super(...arguments);
    this.clickOutsideExclude = "";
    this.document = inject(DOCUMENT);
  }
  excludeCheck() {
    if (this.clickOutsideExclude) {
      try {
        const nodes = Array.from(this.document.querySelectorAll(this.clickOutsideExclude));
        if (nodes) {
          return nodes;
        }
      } catch (err) {
        console.error("[ng-click-outside] Check your exclude selector syntax.", err);
      }
    }
    return [];
  }
  isExclude(target) {
    const nodesExcluded = this.excludeCheck();
    for (let excludedNode of nodesExcluded) {
      if (excludedNode.contains(target)) {
        return true;
      }
    }
    return false;
  }
};
_NgClickOutsideExcludeDirective.ɵfac = (() => {
  let ɵNgClickOutsideExcludeDirective_BaseFactory;
  return function NgClickOutsideExcludeDirective_Factory(t) {
    return (ɵNgClickOutsideExcludeDirective_BaseFactory || (ɵNgClickOutsideExcludeDirective_BaseFactory = ɵɵgetInheritedFactory(_NgClickOutsideExcludeDirective)))(t || _NgClickOutsideExcludeDirective);
  };
})();
_NgClickOutsideExcludeDirective.ɵdir = ɵɵdefineDirective({
  type: _NgClickOutsideExcludeDirective,
  selectors: [["", "clickOutsideExclude", ""]],
  inputs: {
    clickOutsideExclude: "clickOutsideExclude"
  },
  standalone: true,
  features: [ɵɵProvidersFeature([{
    provide: NgClickOutsideExcludeToken,
    useExisting: _NgClickOutsideExcludeDirective
  }]), ɵɵInheritDefinitionFeature]
});
var NgClickOutsideExcludeDirective = _NgClickOutsideExcludeDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgClickOutsideExcludeDirective, [{
    type: Directive,
    args: [{
      selector: "[clickOutsideExclude]",
      standalone: true,
      providers: [{
        provide: NgClickOutsideExcludeToken,
        useExisting: NgClickOutsideExcludeDirective
      }]
    }]
  }], null, {
    clickOutsideExclude: [{
      type: Input
    }]
  });
})();
var _NgClickOutsideDirective = class _NgClickOutsideDirective {
  constructor(_el, _ngZone, document) {
    this._el = _el;
    this._ngZone = _ngZone;
    this.document = document;
    this.clickOutsideEnabled = true;
    this.attachOutsideOnClick = false;
    this.delayClickOutsideInit = false;
    this.emitOnBlur = false;
    this.clickOutsideEvents = "";
    this.clickOutside = new EventEmitter();
    this.excludeDirective = inject(NgClickOutsideExcludeToken, {
      host: true,
      optional: true
    });
    this._events = ["click"];
    this._initOnClickBody = this._initOnClickBody.bind(this);
    this._onClickBody = this._onClickBody.bind(this);
    this._onWindowBlur = this._onWindowBlur.bind(this);
    afterNextRender(() => this._init());
  }
  ngOnDestroy() {
    this._removeClickOutsideListener();
    this._removeAttachOutsideOnClickListener();
    this._removeWindowBlurListener();
  }
  ngOnChanges(changes) {
    if (changes["attachOutsideOnClick"] || changes["emitOnBlur"]) {
      this._init();
    }
  }
  _init() {
    if (this.clickOutsideEvents !== "") {
      this._events = this.clickOutsideEvents.split(",").map((e) => e.trim());
    }
    if (this.attachOutsideOnClick) {
      this._initAttachOutsideOnClickListener();
    } else {
      this._initOnClickBody();
    }
    if (this.emitOnBlur) {
      this._initWindowBlurListener();
    }
  }
  _initOnClickBody() {
    if (this.delayClickOutsideInit) {
      setTimeout(this._initClickOutsideListener.bind(this));
    } else {
      this._initClickOutsideListener();
    }
  }
  _onClickBody(ev) {
    if (!this.clickOutsideEnabled) {
      return;
    }
    if (!this._el.nativeElement.contains(ev.target) && !this.excludeDirective?.isExclude(ev.target)) {
      this._emit(ev);
      if (this.attachOutsideOnClick) {
        this._removeClickOutsideListener();
      }
    }
  }
  /**
   * Resolves problem with outside click on iframe
   * @see https://github.com/arkon/ng-click-outside/issues/32
   */
  _onWindowBlur(ev) {
    setTimeout(() => {
      if (!this.document.hidden) {
        this._emit(ev);
      }
    });
  }
  _emit(ev) {
    if (!this.clickOutsideEnabled) {
      return;
    }
    this._ngZone.run(() => this.clickOutside.emit(ev));
  }
  _initClickOutsideListener() {
    this._ngZone.runOutsideAngular(() => {
      this._events.forEach((e) => this.document.addEventListener(e, this._onClickBody));
    });
  }
  _removeClickOutsideListener() {
    this._ngZone.runOutsideAngular(() => {
      this._events.forEach((e) => this.document.removeEventListener(e, this._onClickBody));
    });
  }
  _initAttachOutsideOnClickListener() {
    this._ngZone.runOutsideAngular(() => {
      this._events.forEach((e) => this._el.nativeElement.addEventListener(e, this._initOnClickBody));
    });
  }
  _removeAttachOutsideOnClickListener() {
    this._ngZone.runOutsideAngular(() => {
      this._events.forEach((e) => this._el.nativeElement.removeEventListener(e, this._initOnClickBody));
    });
  }
  _initWindowBlurListener() {
    this._ngZone.runOutsideAngular(() => {
      this.document.defaultView?.addEventListener("blur", this._onWindowBlur);
    });
  }
  _removeWindowBlurListener() {
    this._ngZone.runOutsideAngular(() => {
      this.document.defaultView?.removeEventListener("blur", this._onWindowBlur);
    });
  }
};
_NgClickOutsideDirective.ɵfac = function NgClickOutsideDirective_Factory(t) {
  return new (t || _NgClickOutsideDirective)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(NgZone), ɵɵdirectiveInject(DOCUMENT));
};
_NgClickOutsideDirective.ɵdir = ɵɵdefineDirective({
  type: _NgClickOutsideDirective,
  selectors: [["", "clickOutside", ""]],
  inputs: {
    clickOutsideEnabled: "clickOutsideEnabled",
    attachOutsideOnClick: "attachOutsideOnClick",
    delayClickOutsideInit: "delayClickOutsideInit",
    emitOnBlur: "emitOnBlur",
    clickOutsideEvents: "clickOutsideEvents"
  },
  outputs: {
    clickOutside: "clickOutside"
  },
  standalone: true,
  features: [ɵɵNgOnChangesFeature]
});
var NgClickOutsideDirective = _NgClickOutsideDirective;
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgClickOutsideDirective, [{
    type: Directive,
    args: [{
      selector: "[clickOutside]",
      standalone: true
    }]
  }], () => [{
    type: ElementRef
  }, {
    type: NgZone
  }, {
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }], {
    clickOutsideEnabled: [{
      type: Input
    }],
    attachOutsideOnClick: [{
      type: Input
    }],
    delayClickOutsideInit: [{
      type: Input
    }],
    emitOnBlur: [{
      type: Input
    }],
    clickOutsideEvents: [{
      type: Input
    }],
    clickOutside: [{
      type: Output
    }]
  });
})();
export {
  NgClickOutsideDirective,
  NgClickOutsideExcludeDirective,
  NgClickOutsideExcludeToken
};
//# sourceMappingURL=ng-click-outside2.js.map

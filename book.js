var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _Book_title, _Book_author, _Book_category, _Book_availabilty, _RefrenceBook_locationcode;
var Book = /** @class */ (function () {
    function Book(title, author, category, availabilty) {
        _Book_title.set(this, void 0);
        _Book_author.set(this, void 0);
        _Book_category.set(this, void 0);
        _Book_availabilty.set(this, void 0);
        __classPrivateFieldSet(this, _Book_title, title, "f");
        __classPrivateFieldSet(this, _Book_author, author, "f");
        __classPrivateFieldSet(this, _Book_category, category, "f");
        __classPrivateFieldSet(this, _Book_availabilty, availabilty, "f");
    }
    Book.prototype.setTitle = function (title) {
        __classPrivateFieldSet(this, _Book_title, title, "f");
    };
    Book.prototype.setAuthor = function (author) {
        __classPrivateFieldSet(this, _Book_author, author, "f");
    };
    Book.prototype.setCategory = function (category) {
        __classPrivateFieldSet(this, _Book_category, category, "f");
    };
    Book.prototype.setAvailabilty = function (availabilty) {
        __classPrivateFieldSet(this, _Book_availabilty, availabilty, "f");
    };
    Book.prototype.getTitle = function () {
        return __classPrivateFieldGet(this, _Book_title, "f");
    };
    Book.prototype.getAuthor = function () {
        return __classPrivateFieldGet(this, _Book_author, "f");
    };
    Book.prototype.getCategory = function () {
        return __classPrivateFieldGet(this, _Book_category, "f");
    };
    Book.prototype.getAvailabilty = function () {
        return __classPrivateFieldGet(this, _Book_availabilty, "f");
    };
    Book.prototype.displyinfo1 = function () {
        return "This title book is ".concat(__classPrivateFieldGet(this, _Book_title, "f"), ", it has ").concat(__classPrivateFieldGet(this, _Book_author, "f"), ", a ").concat(__classPrivateFieldGet(this, _Book_category, "f"), "  and ").concat(__classPrivateFieldGet(this, _Book_availabilty, "f") ? "availabilty" : "no availabilty");
    };
    return Book;
}());
_Book_title = new WeakMap(), _Book_author = new WeakMap(), _Book_category = new WeakMap(), _Book_availabilty = new WeakMap();
var RefrenceBook = /** @class */ (function (_super) {
    __extends(RefrenceBook, _super);
    function RefrenceBook(title, author, category, availabilty, locationcode) {
        var _this = _super.call(this, title, author, category, availabilty) || this;
        _RefrenceBook_locationcode.set(_this, void 0);
        __classPrivateFieldSet(_this, _RefrenceBook_locationcode, locationcode, "f");
        return _this;
    }
    RefrenceBook.prototype.displyinfo2 = function () {
        return " this location book is ".concat(__classPrivateFieldGet(this, _RefrenceBook_locationcode, "f"));
    };
    return RefrenceBook;
}(Book));
_RefrenceBook_locationcode = new WeakMap();

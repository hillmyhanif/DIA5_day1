"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Person = exports.Biodata = void 0;
var Biodata = /** @class */ (function () {
    function Biodata(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    Biodata.prototype.getInfo = function () {
        return "Name: ".concat(this.name, ", Age: ").concat(this.age, ", Email: ").concat(this.email);
    };
    return Biodata;
}());
exports.Biodata = Biodata;
var Person = /** @class */ (function (_super) {
    __extends(Person, _super);
    function Person(name, age, email, address) {
        var _this = _super.call(this, name, age, email) || this;
        _this.address = address;
        return _this;
    }
    Person.prototype.getFullInfo = function () {
        return "".concat(this.getInfo(), ", Address: ").concat(this.address);
    };
    return Person;
}(Biodata));
exports.Person = Person;

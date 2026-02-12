var Car = /** @class */ (function () {
    function Car(engine) {
        this.engine = engine;
    }
    Car.prototype.disp = function () {
        console.log(this.engine);
    };
    return Car;
}());
var obj = new Car("V12");
console.log("Reading engine " + obj.engine);
obj.disp();

var Living = /** @class */ (function () {
    function Living() {
    }
    Living.prototype.human = function (humanHand) {
        this.humanHand = humanHand;
    };
    Living.prototype.horse = function (horseHand) {
        this.horseHand = horseHand;
    };
    Living.prototype.disp = function () {
        console.log("Humans have " + this.humanHand + " hands \n Horse have " + this.horseHand + " legs");
    };
    return Living;
}());
var obj1 = new Living();
obj1.human(2);
obj1.horse(4);
obj1.disp();

class Car {
    engine : string;

    constructor (engine: string) {
        this.engine = engine;
    }

    disp(): void{
        console.log(this.engine);
    }
}

var obj = new Car("V12");
console.log("Reading engine "+ obj.engine)

obj.disp();
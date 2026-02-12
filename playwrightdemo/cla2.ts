class Living {
    humanHand?: number;
    horseHand?: number;

     human(humanHand:number): void {
        this.humanHand = humanHand;
    }

     horse(horseHand:number): void{
        this.horseHand = horseHand;
    }
    disp(): void{
        console.log("Humans have "+ this.humanHand +" hands \n Horse have "+this.horseHand+" legs" )
    }
}

var obj1 = new Living();
obj1.human(2);
obj1.horse(4);
obj1.disp();
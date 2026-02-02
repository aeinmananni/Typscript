"use strict";
// نمیتونیم ار روی این کلاس نمونه ای بسازیم و فقط میتوانیم وراثت دهیم
class UIElement {
    constructor(identifier) {
        this.identifier = identifier;
        this.identifier = identifier;
    }
    clone(targetLocation) {
        return targetLocation;
    }
}
class SideDrawerElement extends UIElement {
    constructor(identifier, position) {
        super(identifier);
        this.identifier = identifier;
        this.position = position;
        this.position = position;
    }
    clone() {
        return super.clone("18.533");
    }
}

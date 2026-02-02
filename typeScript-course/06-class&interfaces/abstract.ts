// نمیتونیم ار روی این کلاس نمونه ای بسازیم و فقط میتوانیم وراثت دهیم
abstract class UIElement {
  constructor(public identifier: string) {
    this.identifier = identifier;
  }

  clone(targetLocation: string) {
    return targetLocation;
  }
}

class SideDrawerElement extends UIElement {
  constructor(public identifier: string, public position: "LEFT" | "RIGHT") {
    super(identifier);
    this.position = position;
  }

  override clone() {
    return super.clone("18.533");
  }
}

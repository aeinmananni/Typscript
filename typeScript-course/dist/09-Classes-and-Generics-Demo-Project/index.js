"use strict";
// در این بخش یک پروژه دمو داریم که میخوایم از برخی از ویژگی ها استفاده کنیم
//  What Is A Linked List
/**
 * اتصال لیست چیزی شبیه به ارایه ها ولی از ان ها کار امد تر هستند
 * زیرا در پایان ایده پشت یک لیست مرتبط
 * این است که ما یک دسته گره در ان داریم و میتونیم هر یک از این گره هارو به عنوان یک ظرف در نظر بگیریم
 * که حاوی مقادیری مثل رشته ها و یا عدد هستند و حتی یک ابجکت
 * و این لیست توسط چند گره ساخته شده است
 * و بنابر این یک ساختار داده است که میتواند بهتر از استفاده از ارایه ها باشد
 * درتس است مفهوم ماثری هست اما در بسیاری از موارد نیازی به استفاده از ان نیست
 * --------------------------------------------------------------------------
 */
//  Creating List & Node Classes
class ListNode {
    constructor(value) {
        this.value = value;
    }
}
class LinkedList {
    constructor() {
        this.length = 0;
    }
    add(value) {
        const node = new ListNode(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        }
        else {
            this.tail.next = node;
            this.tail = node;
        }
        this.length++;
    }
    insertAt(value, pos) {
        if (pos > -1 && pos < this.length && this.root) {
            let current = this.root;
            let index = 0;
            let preiouse = current;
            let node = new ListNode(value);
            if (pos === 0) {
                node.next = this.root;
                this.root = node;
            }
            else {
                while (index++ < pos && current.next) {
                    preiouse = current;
                    current = current.next;
                }
                node.next = current;
                preiouse.next = node;
            }
            this.length++;
            return true;
        }
        else {
            return false;
        }
    }
    removeAt(pos) {
        if (pos > -1 && pos < this.length && this.root) {
            let current = this.root;
            let previuos = current;
            let index = 0;
            if (pos === 0) {
                this.root = current.next;
            }
            else {
                while (index++ < pos && current.next) {
                    previuos = current;
                    current = current.next;
                }
                previuos.next = current.next;
            }
            this.length--;
            return current;
        }
        else {
            return null;
        }
    }
    getNumberOfElements() {
        return this.length;
    }
    print() {
        let current = this.root;
        while (current) {
            console.log(current.value);
            current = current.next;
        }
    }
}
const numberList = new LinkedList();
numberList.add(10);
numberList.add(5);
numberList.add(-4);
console.log("Length : ", numberList.getNumberOfElements());
numberList.print();

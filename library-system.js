/*
1. Step 1: Create a Base Class 
○ Define a class LibraryItem to represent shared properties (title, id, isAvailable) and methods (e.g., checkOut() and returnItem()). 
2. Step 2: Extend the Base Class 
○ Create child classes Book, DVD, and Magazine that inherit from LibraryItem. 
○ Add unique properties and methods for each child class: 
■ Book: Add properties like author and genre. 
■ DVD: Add properties like director and duration. 
■ Magazine: Add properties like issueNumber and publisher. 
3. Step 3: Instantiate Objects 
○ Create instances of each class and test the shared and unique methods.
4. Step 4: Test the Inheritance 
○ Use inherited methods like checkOut() and returnItem() to manage the availability of items. 
○ Test accessing and displaying unique properties of each child class.
*/

class LibraryItem {
    constructor(title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable
    }
    checkOut() {
        if (this.isAvailable === true) {
            this.isAvailable = false;
            return `The title ${this.title} is checked out`
        } else {
            return `The title ${this.title} is already checked out`
        }
    }
    returnItem() {
        if (this.isAvailable === false) {
            this.isAvailable = true;
            return `The title and ID ${this.title}, ${this.id} has been returned`
        } else {
            return `The title and ID ${this.title}, ${this.id} is available for rent`
        }
    }
}

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }

}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director, duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}
class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

const firstBook = new LibraryItem('New Book', 123, true)
const fictionalBook = new Book('It', 666, false, 'King', 'Horror');
const blueRay = new DVD('Star Wars', 987, true, 'Lucas', 130);
const mensHealth = new Magazine('Mens Health', 222, false, 1298, 'Isabel');

/*
console.log(fictionalBook);
console.log(firstBook);
console.log(blueRay);
console.log(mensHealth);

console.log(mensHealth.publisher);
console.log(blueRay.duration);
console.log(fictionalBook.author);

console.log(firstBook.checkOut());
console.log(fictionalBook.returnItem());
console.log(blueRay.checkOut());
console.log(mensHealth.returnItem());

console.log(firstBook.checkOut());
console.log(fictionalBook.returnItem());
console.log(blueRay.checkOut());
console.log(mensHealth.returnItem());

console.log(firstBook.returnItem());
console.log(fictionalBook.checkOut());
console.log(blueRay.returnItem());
console.log(mensHealth.checkOut());
*/

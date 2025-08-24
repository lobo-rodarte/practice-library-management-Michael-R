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

class LibraryItem { // created the base class 
    constructor(title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
    checkOut() { // this method changes the isAvailable to false when called upon to show the library item is checked out
        if (this.isAvailable === true) {
            this.isAvailable = false;
            return `The title ${this.title} is checked out`
        } else {
            return `The title ${this.title} is already checked out`
        }
    }
    returnItem() { // this method changes the isAvailable to true when called upon to show the library item is returned
        if (this.isAvailable === false) {
            this.isAvailable = true;
            return `The title and ID ${this.title}, ${this.id} has been returned`
        } else {
            return `The title and ID ${this.title}, ${this.id} is available for rent`
        }
    }
}

class Book extends LibraryItem { // first sub-class for books
    constructor(title, id, isAvailable, author, genre) { // I had to include these in the constructor in addition to the base items
        super(title, id, isAvailable); // had to include these because I had them setup in the base constructor
        this.author = author;
        this.genre = genre;
    }

}

class DVD extends LibraryItem { // second sub-class for the DVDs
    constructor(title, id, isAvailable, director, duration) { // I had to include these in the constructor in addition to the base items
        super(title, id, isAvailable); // had to include these because I had them setup in the base constructor
        this.director = director;
        this.duration = duration;
    }
}
class Magazine extends LibraryItem { // third sub-class for the magazine
    constructor(title, id, isAvailable, issueNumber, publisher) { // I had to include these in the constructor in addition to the base items
        super(title, id, isAvailable); // had to include these because I had them setup in the base constructor
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}
// below items are the instances for the objects, there is only one per class and sub-class
const firstBook = new LibraryItem('New Book', 123, true)
const fictionalBook = new Book('It', 666, false, 'King', 'Horror');
const blueRay = new DVD('Star Wars', 987, true, 'Lucas', 130);
const mensHealth = new Magazine('Mens Health', 222, false, 1298, 'Isabel');

// these first 4 outputs are the base class and subclasses and it will show the keys and values
console.log(fictionalBook);
console.log(firstBook);
console.log(blueRay);
console.log(mensHealth);

// these outputs are specific and unique identifiers for the subclasses
console.log(mensHealth.publisher);
console.log(blueRay.duration);
console.log(fictionalBook.author);

// these outputs initially change the isAvailable status from where it was to what it is based on the checkout or return
console.log(firstBook.checkOut());
console.log(fictionalBook.returnItem());
console.log(blueRay.checkOut());
console.log(mensHealth.returnItem());

// these outputs are to test the second return statements based on the isAvailable status
console.log(firstBook.checkOut());
console.log(fictionalBook.returnItem());
console.log(blueRay.checkOut());
console.log(mensHealth.returnItem());

// these outputs are to change the status again based on the method used.
console.log(firstBook.returnItem());
console.log(fictionalBook.checkOut());
console.log(blueRay.returnItem());
console.log(mensHealth.checkOut());


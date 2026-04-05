 abstract class book {
  
    #title:string;
    #author:string;
    #category:string;
    #availabilty:boolean;
  
      constructor(title:string,author:string, category:string ,availabilty:boolean){
     this.#title=title;
      this.#author=author;
      this.#category=category;
      this.#availabilty=availabilty;
  
    }
       setTitle(title:string):void{
         this.#title=title;
         
    }
        setAuthor(author:string):void{
      this.#author=author;
    }
     setCategory(category:string):void{
      this.#category=category;
    }
     setAvailabilty(availabilty:boolean):void{
      this.#availabilty=availabilty;
    }
     getTitle(): string{
      return this.#title;
      
    }
      getAuthor():string{
      return this.#author;
    }
    getCategory():string{
      return this.#category;
    }
     getAvailabilty(){
      return this.#availabilty;
    }
  displyinfo1() {
        return `This title book is ${this.#title}, it has ${this.#author }, a ${this.#category}  and ${this.#availabilty ?"availabilty":"no availabilty"}` 
  }
  
}
   class refrenceBook extends book{
      #locationcode:string|number;
        constructor(title:string, author:string, category:string, availabilty:boolean, locationcode:string|number){
        super(title,author,category,availabilty)
        this.#locationcode=locationcode
      }
       displyinfo2() {
        return`  the information book is${this.displyinfo1} and location book is ${this.#locationcode}`
      }     
  }
 class library{
  #books:book[]=[];
  
    addBook(book:book):void{
    this.#books.push(book);
  }
    removeBook(title:string):void{
    this.#books=this.#books.filter(book=>book.getTitle()!==title);
  }
   searchBooks(title:string , author:string):book[]{
    return (this.#books.filter(book=> book.getTitle().includes(title))||
 
    (book=> book.getAuthor().includes(author)))
  }
    filterbycategory(category:string):book[]{
   return (this.#books.filter(book=> book.getCategory().includes(category)))
  }
    toggleAvailabity():void{
   let  element = document.getElementById('btn')
   if (element){
   console.log('availabilty')}
  else{
    console.log('not availabilty')}
  }
  



}

  
  
  
from models import Book,Library

lib=Library()
menu = ["1.addBook", "2.showBooks", "3.searchBooks", "4.borrowedBook", "5.returnBook", "6.Exit"]
while True:
    for item in menu:
        print(item)
    choice=input("Enter your choice:")
    if choice=="1":
        try:
           title=input("Enter your title:")
           author=input("Enter your author:")
           lib.add_book(title,author)
        except ValueError as e:
            print("Error:",e)

    elif choice=="2":
        lib.show_books()

    elif choice=="3":
        title=input("Enter your title:")
        for b in lib.search_book(title):
            print(b)

    elif choice=="4":
        title=input("Enter your title:")
        lib.borrow(title)

    elif choice=="5":
        title=input("Enter your title:")
        lib.return_book(title)

    elif choice=="6":
        break

    else:
        print("invalid choice")


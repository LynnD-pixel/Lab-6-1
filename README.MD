How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety in this object-oriented program by requiring every variable, property, method parameter, and return value to have a clearly defined type. 

How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?

Inheritance reduced code duplication by allowing PhysicalProduct and DigitalProduct to share common functionality defined in the Product base class. Properties like sku, name, and price, only needed to be written once. This keeps the codebase smaller and easier to maintain.

What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?

Encapsulation and access modifiers improve the system by protecting the internal state of each product and clearly defining how other parts of the program are allowed to interact with it.

If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?

If a new product type were added, polymorphism would make the extension straightforward because the rest of the program works with the base Product type, the new class would only need to extend Product and implement its own version of getPriceWithTax then added to the products array. 
Variable Declaration in TypeScript:

The type syntax for declaring a variable in 
TypeScript is to include a colon (:) after the variable name,
 followed by its type. 
 Just as in JavaScript, we use the var keyword to declare a variable.

When you declare a variable, you have four options −

Declare its type and value in one statement.
var [indentifier] : [type-annotation] = value;

Declare its type but no value.
In this case, the variable will be set to undefined.
var [indentifier] : [type-annotation];

Declare its value but no type. 
The variable type will be set to the data type of the assigned value.

var [indentifier] = value;

Declare neither value not type. 
In this case, the data type of the variable will be any and will be initialized to undefined.

var [indentifier];


Global Scope − Global variables are declared outside the programming constructs. These variables can be accessed from anywhere within your code.

Class Scope − These variables are also called fields. Fields or class variables are declared within the class but outside the methods. These variables can be accessed using the object of the class. Fields can also be static. Static fields can be accessed using the class name.

Local Scope − Local variables, as the name suggests, are declared within the constructs like methods, loops etc. Local variables are accessible only within the construct where they are declared.
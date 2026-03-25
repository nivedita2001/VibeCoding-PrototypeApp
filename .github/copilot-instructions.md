# Product Requirements Document (PRD)

## 1. Overview / Purpose
Create a static, client-side web app for online shoppers to browse, view details, add to cart, and checkout fruit products. The app demonstrates basic e-commerce concepts with a dynamic, visually appealing UI, but does not include backend functionality.

## 2. Target Audience
- Online shoppers interested in ordering fruit products.
- Users accessing the app from desktop or mobile devices.

## 3. Core Features & Pages

### 3.1 Products Page
- Displays a list of 10 fruit products (name, price per unit, emoji image).
- Allows users to select quantity and add products to the shopping cart.

### 3.2 ProductDetails Page
- Shows detailed info for a selected product: name, description, price per unit, emoji image.
- Includes navigation back to the Products page.
- The Details page can only be accessed if a product is selected; otherwise, a message is shown.

### 3.3 ShoppingCart Page
- Lists products added to the cart (name, quantity, total price per product).
- Allows updating quantity and removing products from the cart.

### 3.4 Checkout Page
- Summarizes products being purchased (name, quantity, price).
- Displays total price and a “Process Order” button.
- After processing an order, a Thank You page is shown to confirm successful checkout.

### 3.5 Navigation Menu
- Left-side navigation bar for switching between Products, ProductDetails, ShoppingCart, and Checkout pages.
- Each navigation button displays an emoji representing the page.
- When the navigation bar is collapsed (display width < 600px), only the emoji is shown and it is centered horizontally in the nav bar.
- The active page is highlighted more clearly in the navigation bar.
- The navigation bar transitions smoothly between expanded and collapsed states for improved user experience.

## 4. Use Cases / User Flows
- User browses products, views details, adds items to cart, reviews cart, and checks out.
- User can update or remove items in the cart.
- User navigates between pages using the left-side menu.

## 5. Technical Requirements

### Sample Dataset: Fruit Products

| Name       | Description                  | Price per Unit | Unit   | Emoji |
|------------|------------------------------|----------------|--------|-------|
| Apple      | Crisp and sweet              | $1.00          | each   | 🍎    |
| Banana     | Soft and rich in potassium   | $0.50          | each   | 🍌    |
| Orange     | Juicy and tangy              | $0.80          | each   | 🍊    |
| Grape      | Small and seedless           | $2.00          | lb     | 🍇    |
| Watermelon | Refreshing and hydrating     | $4.00          | each   | 🍉    |
| Lemon      | Tart and zesty               | $0.60          | each   | 🍋    |
| Strawberry | Sweet and fragrant           | $3.00          | lb     | 🍓    |
| Pineapple  | Tropical and tangy           | $2.50          | each   | 🍍    |
| Peach      | Soft and juicy               | $1.20          | each   | 🍑    |
| Cherry     | Sweet and tart               | $3.50          | lb     | 🍒    |


## 6. Non-Functional Requirements
- No backend: No authentication, payment processing, or database.
- Static prototype: Demonstrates concepts only.

## 7. Out of Scope
- User authentication
- Payment processing
- Persistent storage or database integration
- Advanced responsive design or accessibility features

## 8. Deliverables
- Source code for a static web app implementing the above features.
- Sample dataset of 10 fruit products.
- Basic styling and navigation.

---

# Wireframes

## Products Page

Products Page

+-----------------------------+---------------------------------------------+
| [Nav Bar]                   |  Products                                  |
|                             |  ----------------------------------------  |
|                             |  🍎 Apple      $1.00/each   [Qty:__] [Add] |
|                             |  🍌 Banana     $0.50/each   [Qty:__] [Add] |
|                             |  🍊 Orange     $0.80/each   [Qty:__] [Add] |
|                             |  🍇 Grape      $2.00/lb     [Qty:__] [Add] |
|                             |  🍉 Watermelon $4.00/each   [Qty:__] [Add] |
|                             |  🍋 Lemon      $0.60/each   [Qty:__] [Add] |
|                             |  🍓 Strawberry $3.00/lb     [Qty:__] [Add] |
|                             |  🍍 Pineapple  $2.50/each   [Qty:__] [Add] |
|                             |  🍑 Peach      $1.20/each   [Qty:__] [Add] |
|                             |  🍒 Cherry     $3.50/lb     [Qty:__] [Add] |
+-----------------------------+---------------------------------------------+

## Product Details Page

Product Details Page

+-----------------------------+-------------------------------+
| [Nav Bar]                   |  Product Details              |
|                             |  --------------------------  |
|                             |  🍎 Apple                    |
|                             |  Description: Crisp and sweet|
|                             |  Price: $1.00/each           |
|                             |  [Qty:__] [Add to Cart]      |
|                             |  [Back to Products]          |
+-----------------------------+-------------------------------+

## Shopping Cart Page

Shopping Cart Page

+-----------------------------+---------------------------------------------+
| [Nav Bar]                   |  Shopping Cart                             |
|                             |  ----------------------------------------  |
|                             |  🍎 Apple      x2   $2.00   [Update] [X]   |
|                             |  🍌 Banana     x3   $1.50   [Update] [X]   |
|                             |  ...                                      |
|                             |  ----------------------------------------  |
|                             |  [Proceed to Checkout]                    |
+-----------------------------+---------------------------------------------+

## Checkout Page

Checkout Page

+-----------------------------+---------------------------------------------+
| [Nav Bar]                   |  Checkout                                  |
|                             |  ----------------------------------------  |
|                             |  🍎 Apple      x2   $2.00                  |
|                             |  🍌 Banana     x3   $1.50                  |
|                             |  ...                                      |
|                             |  ----------------------------------------  |
|                             |  Total: $3.50                             |
|                             |  [Process Order]                          |
+-----------------------------+---------------------------------------------+

## Navigation Bar

Navigation Bar (Expanded)

+-----------------------------+-----------------------------+
| [🍎 Products         ]      |                             |
| [🔍 Product Details  ]      |   Main Content Area         |
| [🛒 Shopping Cart    ]      |                             |
| [💳 Checkout         ]      |                             |
+-----------------------------+-----------------------------+

Navigation Bar (Collapsed, < 300px width)

+-----+-----------------------------+
| P   |                             |
| D   |   Main Content Area         |
| C   |                             |
| O   |                             |
+-----+-----------------------------+
Legend: P=Products, D=Details, C=Cart, O=Checkout

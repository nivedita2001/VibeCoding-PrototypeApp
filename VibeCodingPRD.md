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

### 3.3 ShoppingCart Page
- Lists products added to the cart (name, quantity, total price per product).
- Allows updating quantity and removing products from the cart.

### 3.4 Checkout Page
- Summarizes products being purchased (name, quantity, price).
- Displays total price and a “Process Order” button.

### 3.5 Navigation Menu
- Left-side navigation bar for switching between Products, ProductDetails, ShoppingCart, and Checkout pages.
- Collapses to 1–2 letter abbreviations when display width < 300px.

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

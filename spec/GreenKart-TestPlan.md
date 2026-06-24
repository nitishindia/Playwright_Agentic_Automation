# GreenKart E-Commerce Test Plan

## Application Overview

GreenKart is a vegetable and fruit e-commerce application that allows users to browse products, search for items, add them to a cart, view special deals, and proceed through checkout with order placement. The application features a product catalog, shopping cart functionality, promotional offers, and a checkout flow with country selection.

## Test Scenarios

### 1. Product Browsing and Display

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify home page loads with product grid

**File:** `tests/product-browsing/home-page-load.spec.ts`

**Steps:**
  1. Navigate to https://rahulshettyacademy.com/seleniumPractise/
    - expect: Page title is 'GreenKart - veg and fruits kart'
    - expect: GREENKART logo is visible
    - expect: Product grid is displayed with vegetable and fruit items
  2. Verify the header navigation bar is visible
    - expect: Search box is present
    - expect: Top Deals link is visible
    - expect: Flight Booking link is visible
    - expect: Cart icon is visible
    - expect: Cart item counter shows 0 items and 0 price
  3. Scroll down to view all available products
    - expect: At least 10-12 different products are visible (Brocolli, Cauliflower, Cucumber, Beetroot, Carrot, Tomato, Beans, Brinjal, Capsicum, Mushroom, Potato, etc.)
    - expect: Each product displays an image, name, and price
  4. Verify footer content
    - expect: Copyright year and company name 'GreenKart' are visible
    - expect: Footer text mentions 'buy veg and fruits online'

#### 1.2. Verify product card layout and controls

**File:** `tests/product-browsing/product-card-layout.spec.ts`

**Steps:**
  1. Observe a single product card
    - expect: Product image is displayed
    - expect: Product name is shown as a heading
    - expect: Price in rupees (₹) is visible
    - expect: Quantity adjustment controls (-, input field, +) are present
    - expect: ADD TO CART button is visible
  2. Test quantity adjustment controls
    - expect: Initial quantity value is 1
    - expect: Clicking + button increases quantity
    - expect: Clicking - button decreases quantity (minimum is 1)
    - expect: Quantity can be manually edited in the input field
  3. Verify that multiple products have the same structure
    - expect: All product cards follow consistent layout and styling
    - expect: All cards have functional controls

#### 1.3. Verify all product variants are displayed correctly

**File:** `tests/product-browsing/product-variants.spec.ts`

**Steps:**
  1. Check product availability
    - expect: Products include vegetables (Brocolli, Cauliflower, Cucumber, Beans, Brinjal, Capsicum) with prices
    - expect: Products include root vegetables (Beetroot, Carrot, Potato) with prices
    - expect: Products include other items (Tomato, Mushroom) with prices
  2. Verify product prices are displayed in rupees
    - expect: All products show price in Indian rupees (₹) format
    - expect: Prices vary by product (e.g., Brocolli ₹120, Tomato ₹16, etc.)
  3. Verify product images load correctly
    - expect: Each product has an associated image displayed
    - expect: Images are properly aligned in product cards

### 2. Search and Filter Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Test search by product name

**File:** `tests/search/search-by-name.spec.ts`

**Steps:**
  1. Click on the search box and type 'brocolli'
    - expect: Search box accepts text input
    - expect: Products are filtered to show only Brocolli
  2. Verify only matching products are displayed
    - expect: Only Brocolli product is shown in the grid
    - expect: Non-matching products are hidden
    - expect: Product details remain intact
  3. Clear the search box
    - expect: All products are displayed again
    - expect: Filter is removed and full product list is restored

#### 2.2. Test search with partial product names

**File:** `tests/search/search-partial-names.spec.ts`

**Steps:**
  1. Type 'bea' in the search box
    - expect: Products containing 'bea' are filtered (e.g., Beans, Beetroot)
    - expect: Multiple matching products are displayed
  2. Type 'tom' in the search box
    - expect: Only Tomato product is displayed
  3. Type 'cau' in the search box
    - expect: Only Cauliflower product is displayed

#### 2.3. Test search with case insensitivity

**File:** `tests/search/search-case-insensitive.spec.ts`

**Steps:**
  1. Type 'BROCOLLI' in uppercase in the search box
    - expect: Search works regardless of case
    - expect: Brocolli product is displayed
  2. Type 'BrOcLLi' in mixed case
    - expect: Search is case-insensitive
    - expect: Brocolli product is displayed

#### 2.4. Test search with no matching results

**File:** `tests/search/search-no-results.spec.ts`

**Steps:**
  1. Type a non-existent product name like 'xyz123' in the search box
    - expect: No products are displayed
    - expect: User can see that search found no results
  2. Clear the search box
    - expect: All products are displayed again

### 3. Shopping Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 3.1. Test adding single product to cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Click ADD TO CART button for Brocolli (₹120)
    - expect: Product is added to cart
    - expect: Cart item counter updates to 1 item
    - expect: Cart total price updates to ₹120
    - expect: Product card remains on the page for further interaction
  2. Click on the Cart icon in header
    - expect: Cart sidebar/page shows the added Brocolli product
    - expect: Product quantity is 1
    - expect: Product total is ₹120
    - expect: PROCEED TO CHECKOUT button is visible

#### 3.2. Test adding multiple different products to cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Clear cart first by navigating to home page
    - expect: Cart is empty with 0 items and ₹0 price
  2. Add Brocolli (₹120) to cart
    - expect: Cart updates to 1 item, ₹120 total
  3. Add Cauliflower (₹60) to cart
    - expect: Cart updates to 2 items, ₹180 total
  4. Add Tomato (₹16) to cart
    - expect: Cart updates to 3 items, ₹196 total
  5. Open cart to verify all products are listed
    - expect: Cart displays all three products
    - expect: Brocolli: 1 × ₹120 = ₹120
    - expect: Cauliflower: 1 × ₹60 = ₹60
    - expect: Tomato: 1 × ₹16 = ₹16
    - expect: Total: ₹196

#### 3.3. Test increasing product quantity in home page

**File:** `tests/cart/increase-product-quantity.spec.ts`

**Steps:**
  1. Find Brocolli product card and click + button 3 times
    - expect: Quantity field shows 4
    - expect: ADD TO CART button is still visible
  2. Click ADD TO CART for Brocolli with quantity 4
    - expect: Cart updates to 4 items
    - expect: Cart total is ₹480 (4 × ₹120)
  3. Open cart to verify quantity
    - expect: Brocolli shows quantity of 4
    - expect: Total price is ₹480

#### 3.4. Test removing product from cart

**File:** `tests/cart/remove-product-from-cart.spec.ts`

**Steps:**
  1. Add Brocolli and Cauliflower to cart
    - expect: Cart shows 2 items, ₹180 total
  2. Open cart and click the remove (×) button for Cauliflower
    - expect: Cauliflower is removed from cart
    - expect: Cart updates to 1 item, ₹120 total
    - expect: Only Brocolli remains in cart
  3. Click remove button for Brocolli
    - expect: Brocolli is removed from cart
    - expect: Cart becomes empty showing 0 items, ₹0 total

#### 3.5. Test cart persistence and updating

**File:** `tests/cart/cart-persistence.spec.ts`

**Steps:**
  1. Add multiple products to cart (Brocolli, Cauliflower, Cucumber)
    - expect: Cart shows 3 items with correct total price
  2. Navigate away from cart (e.g., use search)
    - expect: Cart data is preserved
    - expect: Cart counter still shows 3 items
  3. Add another product to cart
    - expect: New product is added to existing cart items
    - expect: Cart counter now shows 4 items
    - expect: Total price includes new product

### 4. Top Deals and Offers

**Seed:** `tests/seed.spec.ts`

#### 4.1. Navigate to Top Deals page

**File:** `tests/offers/navigate-to-deals.spec.ts`

**Steps:**
  1. Click on 'Top Deals' link in the header
    - expect: Page navigates to the offers page
    - expect: URL changes to '#/offers'
    - expect: Page title remains 'GreenKart - veg and fruits kart'

#### 4.2. Verify Top Deals page layout

**File:** `tests/offers/deals-page-layout.spec.ts`

**Steps:**
  1. Observe the Top Deals page structure
    - expect: Page size dropdown is visible with options (5, 10, 20)
    - expect: Search box is present to filter deals
    - expect: Pagination controls are displayed (First, Previous, 1, 2, 3, 4, Next, Last)
    - expect: A sortable table is shown with discounted products
  2. Verify table columns
    - expect: Column 1: Veg/fruit name (clickable to sort)
    - expect: Column 2: Price (clickable to sort)
    - expect: Column 3: Discount price (clickable to sort)
  3. Verify delivery date selection interface
    - expect: Delivery date selector with date spinners is visible
    - expect: Date is pre-populated with current or default date

#### 4.3. Verify discount products are displayed

**File:** `tests/offers/discount-products.spec.ts`

**Steps:**
  1. Check the default view showing 5 items per page
    - expect: Products like Wheat, Tomato, Strawberry, Rice, Potato are displayed
    - expect: Each product shows regular price and discounted price
    - expect: Discount price is lower than regular price
  2. Verify discount information
    - expect: All products have both regular and discount prices
    - expect: Example: Wheat ₹67 regular, ₹28 discount
    - expect: Example: Tomato ₹37 regular, ₹26 discount

#### 4.4. Test page size selector on Top Deals

**File:** `tests/offers/page-size-selector.spec.ts`

**Steps:**
  1. Set page size to 5 items (default)
    - expect: 5 products are displayed per page
  2. Change page size to 10
    - expect: Page reloads to show 10 products per page
  3. Change page size to 20
    - expect: Page reloads to show 20 products per page

#### 4.5. Test pagination on Top Deals

**File:** `tests/offers/pagination.spec.ts`

**Steps:**
  1. Set page size to 5 and observe page 1
    - expect: First 5 products are displayed
    - expect: Page 1 button is highlighted as current
    - expect: First and Previous buttons are disabled
  2. Click on page 2
    - expect: Next 5 products are displayed
    - expect: Page 2 button is highlighted
    - expect: Next and Previous buttons are enabled
  3. Click Next button
    - expect: Moves to the next page
    - expect: Product list updates
  4. Click Last button
    - expect: Moves to the last page with available products
    - expect: Next button becomes disabled
  5. Click First button
    - expect: Returns to page 1
    - expect: First and Previous buttons are disabled

#### 4.6. Test search on Top Deals page

**File:** `tests/offers/search-deals.spec.ts`

**Steps:**
  1. Type 'wheat' in the search box on Top Deals
    - expect: Products are filtered to show only Wheat
  2. Type 'potato' in the search box
    - expect: Products are filtered to show only Potato
  3. Clear the search box
    - expect: All products are displayed again
  4. Type a non-existent product name
    - expect: No products are displayed
    - expect: Table shows no results

#### 4.7. Test column sorting on Top Deals

**File:** `tests/offers/column-sorting.spec.ts`

**Steps:**
  1. Click on 'Veg/fruit name' column header
    - expect: Products are sorted by name
    - expect: Alert message indicates 'Sorted by name: descending order'
  2. Click on 'Price' column header
    - expect: Products are sorted by regular price
    - expect: List order changes accordingly
  3. Click on 'Discount price' column header
    - expect: Products are sorted by discount price
    - expect: List order changes accordingly
  4. Click a column header again to toggle sort order
    - expect: Sort order toggles between ascending and descending

### 5. Checkout and Order Placement

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete checkout flow with single product

**File:** `tests/checkout/single-product-checkout.spec.ts`

**Steps:**
  1. Add Brocolli to cart and open cart
    - expect: Cart displays Brocolli with correct price
  2. Click PROCEED TO CHECKOUT button
    - expect: Navigates to cart details page
    - expect: URL shows '#/cart'
    - expect: Product table displays product name, quantity, price, and total
  3. Click PLACE ORDER button
    - expect: Navigates to checkout page
    - expect: URL changes to '#/country'
    - expect: Country selection dropdown is displayed
  4. Select a country from the dropdown (e.g., India)
    - expect: Country is selected in the dropdown
    - expect: Selection is visible
  5. Check the Terms & Conditions checkbox
    - expect: Checkbox is checked
    - expect: Proceed button becomes enabled
  6. Click PROCEED button
    - expect: Order is processed
    - expect: Checkout is completed (verify success message if present)

#### 5.2. Test promo code application on cart

**File:** `tests/checkout/promo-code.spec.ts`

**Steps:**
  1. Add products to cart and navigate to cart page
    - expect: Cart page displays with order summary
  2. Enter a promo code in the promo code field
    - expect: Text input accepts the code
  3. Click Apply button
    - expect: Promo code is processed
    - expect: If valid: discount is applied and total is updated
    - expect: If invalid: error message or no change occurs
  4. Verify discount section
    - expect: Discount percentage is shown
    - expect: Total after discount is calculated and displayed

#### 5.3. Verify order summary calculations

**File:** `tests/checkout/order-summary.spec.ts`

**Steps:**
  1. Add multiple products to cart: Brocolli (₹120), Cauliflower (₹60), Tomato (₹16)
    - expect: Cart counter shows 3 items
  2. Navigate to cart details page
    - expect: Product table shows all three items
    - expect: Each product shows correct quantity and total price
  3. Verify order summary section
    - expect: No. of Items: 3
    - expect: Total Amount: ₹196
    - expect: Discount: 0%
    - expect: Total After Discount: ₹196
  4. Without promo code, proceed to checkout
    - expect: All amounts remain unchanged in checkout page

#### 5.4. Test country selection in checkout

**File:** `tests/checkout/country-selection.spec.ts`

**Steps:**
  1. Add a product and reach the checkout page
    - expect: Country dropdown is displayed and set to default 'Select'
  2. Click on the country dropdown
    - expect: Dropdown expands showing all countries alphabetically
  3. Select 'India' from the list
    - expect: India is selected and displayed in the dropdown
  4. Select 'United States' from the list
    - expect: United States is selected and displayed in the dropdown
  5. Verify the list contains all major countries
    - expect: Countries include: Afghanistan, Australia, Brazil, Canada, China, France, Germany, India, Japan, Mexico, Russia, United Kingdom, United States, and many others

#### 5.5. Test Terms & Conditions agreement

**File:** `tests/checkout/terms-conditions.spec.ts`

**Steps:**
  1. Reach the checkout page (country selection page)
    - expect: A checkbox for Terms & Conditions agreement is present
    - expect: A link to 'Terms & Conditions' is visible
  2. Click on the Terms & Conditions link
    - expect: Navigates to the Terms & Conditions page
    - expect: URL changes to '#/policy'
    - expect: Policy text is displayed with a link to return home
  3. Click Home link on the policy page
    - expect: Returns to the main shopping page
  4. Go back to checkout page and check the Terms & Conditions checkbox
    - expect: Checkbox is marked as checked
  5. Verify Proceed button state
    - expect: Proceed button is enabled when checkbox is checked
    - expect: Proceed button may be disabled when checkbox is unchecked (if validation exists)

#### 5.6. Test incomplete checkout scenarios

**File:** `tests/checkout/incomplete-checkout.spec.ts`

**Steps:**
  1. Add a product and navigate to checkout page
    - expect: Country dropdown is at default value 'Select'
  2. Attempt to click Proceed without selecting a country
    - expect: Proceed button may be disabled, or error message appears requiring country selection
  3. Attempt to click Proceed without checking Terms & Conditions
    - expect: Proceed button may be disabled, or validation prevents proceeding
  4. Select a country
    - expect: Proceed button becomes active (if it was disabled)
  5. Check Terms & Conditions checkbox and click Proceed
    - expect: Order can be completed with both validations passed

### 6. Edge Cases and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 6.1. Test with empty cart

**File:** `tests/edge-cases/empty-cart.spec.ts`

**Steps:**
  1. Navigate to home page with an empty cart
    - expect: Cart counter shows 0 items and ₹0 price
  2. Click on Cart icon when cart is empty
    - expect: Cart displays with no products listed
    - expect: PROCEED TO CHECKOUT button is visible but may be disabled or should handle empty state

#### 6.2. Test adding same product multiple times

**File:** `tests/edge-cases/same-product-multiple-times.spec.ts`

**Steps:**
  1. Add Brocolli to cart (quantity 1)
    - expect: Cart shows 1 item, ₹120
  2. Add Brocolli again with quantity 2
    - expect: Cart updates to 3 items total, ₹360 total
    - expect: Product may be consolidated or listed separately based on implementation
  3. Open cart to verify total quantity
    - expect: Total shows correct accumulated quantity for Brocolli

#### 6.3. Test navigation while cart has items

**File:** `tests/edge-cases/navigation-with-cart.spec.ts`

**Steps:**
  1. Add multiple products to cart
    - expect: Cart shows correct count
  2. Click on 'Top Deals' link
    - expect: Navigation to offers page works
    - expect: Cart data is preserved
  3. Navigate back to home page (using browser back or home link)
    - expect: Cart items are still present
    - expect: Cart count and totals remain unchanged

#### 6.4. Test product quantity adjustment extremes

**File:** `tests/edge-cases/quantity-extremes.spec.ts`

**Steps:**
  1. Click - button when quantity is 1
    - expect: Quantity remains at 1 (cannot go below 1)
  2. Click + button multiple times to increase quantity to high value
    - expect: Quantity increases without limit or with reasonable maximum
  3. Add to cart with high quantity
    - expect: Cart correctly calculates total with high quantity
    - expect: Price multiplier is accurate

#### 6.5. Test page refresh with cart items

**File:** `tests/edge-cases/page-refresh-with-cart.spec.ts`

**Steps:**
  1. Add multiple products to cart
    - expect: Cart shows items and total
  2. Refresh the browser page
    - expect: Page reloads
    - expect: Cart items and totals may be preserved (if using localStorage) or cleared (if session-based)
    - expect: Verify application behavior

#### 6.6. Test navigation to invalid URLs

**File:** `tests/edge-cases/invalid-urls.spec.ts`

**Steps:**
  1. Navigate to an invalid hash route like '#/invalid-page'
    - expect: Application handles the route gracefully
    - expect: User is either redirected to home or sees an error message
    - expect: No console errors occur
  2. Navigate to '#/home'
    - expect: Behavior is consistent with application routing

### 7. UI/UX and Cross-Browser Verification

**Seed:** `tests/seed.spec.ts`

#### 7.1. Verify responsive layout

**File:** `tests/ui-ux/responsive-layout.spec.ts`

**Steps:**
  1. View the application on different viewport sizes
    - expect: Navigation bar is visible and functional
    - expect: Product grid is responsive and adapts to screen size
    - expect: Cart icon and counter are accessible
  2. Test on mobile viewport (320x480)
    - expect: Products are displayed in a single column or adjusted layout
    - expect: Buttons and links are touch-friendly
  3. Test on tablet viewport (768x1024)
    - expect: Products may be in 2 columns
    - expect: Layout is properly proportioned
  4. Test on desktop viewport (1920x1080)
    - expect: Products are in multiple columns
    - expect: Full layout is visible without scrolling for products

#### 7.2. Verify all links are functional

**File:** `tests/ui-ux/all-links-functional.spec.ts`

**Steps:**
  1. Click on GREENKART logo
    - expect: Navigates to home page
    - expect: URL changes to '#/'
  2. Click on external link 'Get Shortlisted by Recruiters'
    - expect: Opens external link (may open in new tab or same window)
    - expect: No errors occur
  3. Click on 'Flight Booking' link
    - expect: Navigates to external Flight Booking website
    - expect: Link is functional
  4. Click on 'Top Deals'
    - expect: Navigates to '#/offers' page successfully
  5. Click on 'Cart'
    - expect: Opens cart view/sidebar

#### 7.3. Verify consistent styling and colors

**File:** `tests/ui-ux/consistent-styling.spec.ts`

**Steps:**
  1. Observe product cards on home page
    - expect: All product cards have consistent styling
    - expect: Font sizes are uniform
    - expect: Button colors and styles are consistent
  2. Observe buttons throughout the application
    - expect: All primary buttons (ADD TO CART, PROCEED TO CHECKOUT, PLACE ORDER, PROCEED) have consistent styling
    - expect: Secondary buttons have consistent styling
  3. Check header and footer styling
    - expect: Header styling is consistent
    - expect: Footer text is readable with proper contrast

#### 7.4. Verify loading states and transitions

**File:** `tests/ui-ux/loading-transitions.spec.ts`

**Steps:**
  1. Add products to cart and observe cart counter updates
    - expect: Counter updates smoothly
    - expect: No lag or visual glitches
  2. Navigate between pages (home to offers, cart to checkout)
    - expect: Page transitions are smooth
    - expect: Content loads properly
    - expect: No broken layouts
  3. Use search functionality
    - expect: Results filter smoothly
    - expect: No loading delays that affect usability

#### 7.5. Verify currency and formatting consistency

**File:** `tests/ui-ux/currency-formatting.spec.ts`

**Steps:**
  1. Check all price displays across the application
    - expect: All prices use rupee symbol (₹)
    - expect: Prices are in consistent format
    - expect: Whole numbers are used (no decimal points)
  2. Check cart and order summary pricing
    - expect: Totals are calculated correctly
    - expect: Currency formatting is consistent throughout
    - expect: Price updates reflect correct calculations

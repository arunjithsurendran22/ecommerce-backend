# F4Fish

Created by: Anandeswar M
Tags: Requirements

# Business Model

F4Fish delivers fresh items such as fish, chicken, meat, and other cooking essentials right to your doorstep. Our mission is to ensure that you receive the highest quality products, sourced directly from trusted suppliers. We prioritize freshness and convenience, allowing you to enjoy nutritious and delicious meals without the hassle of shopping. With F4Fish, you can save time and effort, knowing that your ingredients are carefully selected and delivered with utmost care. Experience the ease of cooking with our reliable and efficient delivery service.

---

## Software details

This e-commerce platform is a multi-vendor application where F4Fish will have multiple stores across the country. This means that the admin can manage all the stores within the same panel, while F4Fish can open new stores nationwide. Customers will experience F4Fish as a single, unified shop.

## Customer App

**Designer Note:** First-time users should be greeted with a welcome screen showcasing the fresh items the company provides. This welcome screen will only appear the first time the user accesses the app.

**Designer Note:** Please design a couple of loading animations to enhance the professionalism of the app. 

Notification system should be implemented. 

**Login Page:**

- Users should be able to log in with their phone numbers. **Designer Note:** It’s better if the company logo is shown on both the OTP page and the phone number page.
- While logging in, there should be a field to provide the referral code.
- Initially, there is no need to show the login page to users. After the welcome page, users should be directly redirected to the dashboard.
- There should be a simple sign-up process that only requires the customer's name. This name can be used in the recommendation title on the dashboard. More details will be added below.

**Dashboard (Home Page):**

- There should be promotional banners to provide the customer to current offers or to run awareness program.
- There should be an option to search for products.
- Users should be given platform-recommended products. **Designer Note:** "Recommend to Anand" should be the title. The recommendation should include the customer's name.
- Users should be provided with categories to choose from.
- Users should be provided with multiple category layouts, and the admin can choose which categories to display on the dashboard.
- Users should be provided with offer products. **Designer Note:** The product should highlighted.
- All products displayed on the page should be able to be added to the cart and have their quantity updated directly from the page. (This functionality should apply to all pages where products are displayed on the platform.)
- If a product is added to the cart, a cart preview should appear on the dashboard page. **Designer Note:** For reference, please look at how Zomato displays their cart preview at the bottom of the page.
- If the user is a subscribed user, there should be a section that displays the subscription items, allowing the user to easily add products to their cart. (More details about the subscription functionality are provided below)
- The platform should detect the user's location and automatically assign them to the nearest F4Fish store. There should also be an option to manually change the store.
- If a subscription is about to end, the user should be notified on the dashboard through a pop-up or other means. Through the pop-up, users can renew their subscription.
- If the admin allocates any express delivery products, there should be a section on the dashboard listing these express products.
- **Designer Note:** It would be better to include some testimonials for F4fish products at the bottom.

**Address Page:** Through this, users can manage their addresses by adding or deleting them, and they can also set a specific address for delivery.

- List all added addresses with filter options such as home, work, and other.
- Users should be able to delete addresses.
- Users should be able to add addresses. While adding an address, users should be able to choose whether the address is for home, work, or other.

**Product List Page:**  This page will display products that fall under a specific category. Both products and sub-products will be shown here. One thing to note is that on this platform, there are categories that contain products, and sometimes there are sub-products under those products. **Designer Note:** Please refer to 'Fresh to Home'; it may help in understanding the listing.

- **Designer Note:** You can take inspiration for this page from Zepto and Duzo. This is just a suggestion.
- Users should be able to filter products by category, sub-category, and pricing.
- In the filter section, there should be a special option to enable subscription items. If the user has purchased any subscriptions, the items in the subscription will be displayed there.

**Product Details Page:**

- Users should be able to see more details of the product, including the description, multiple images, and pricing.
- If the admin adds a YouTube link, the user should be able to view the video directly through the app.
- Basic functionalities, such as adding to the cart and other actions, should work here.
- On this page, users should also see other related products (This can be a product that falls under the same category or subcategory.).

**Cart Page:** This page will help users understand the total amount and view the items they have added. It will also allow users to place their order.

- List all the product that added to cart.
- Show the total amount and its breakdown. **Designer Note:** It’s better if the price breakdown is shown only when the user taps on the 'More' option. Please refer other e-commcers platform to make it user friendly.
- There should be an option to use customer referral coins during checkout.
- There should be an option to apply the coupon code.
- **Designer Note:** The user should be informed about the total amount they have saved by applying the coupon and referral coins.
- If there are any express products in the cart, no other non-express products can be added to the cart.
- During the checkout process, users can choose a delivery time slot for the next day or any future date.
- Users should be able to place the order by completing the payment. After placing the order, users should be displayed with a beautiful congratulatory message.
- If the user is not logged in, they should be redirected to the login page. After completing the login process, the user should be redirected to the checkout page.
- There should be an option for the customer to select cash on delivery.

**Subscription page:** With this subscription, users will be able to purchase a plan that provides fresh items according to a specified quantity and for a particular period. . This allows users to make a single payment and receive their items without any delivery charges. The user only needs to order the items whenever they need them, and they will not be charged if the item is included in the subscription. 

- List all the subscription.
- User should able to purchase the subscription.
- Users must also be logged in to purchase a subscription.

**Order Page:** Once an order is placed, it will be displayed here. Users can see their order and understand the delivery status.

- List all the orders with a filter option for delivery status.
- For orders that are not delivered, show a glimpse of the order stack.
- On the order detail page, provide an option to create a help ticket with the order ID.
- Order status should send through a push notification.

**Referral Page:** A user will be assigned a referral code. If the user shares this code with another user and that user applies the code while logging in, the original user will be rewarded with a platform coin. This coin can be used to get a discount.

- User should displayed with platform coin.
- User should displayed with referral code and should able to copy that.
- There should be a page where users can see their referred users. They should also be able to understand if their referral has resulted in earning a coin.

**Wish list page:** This is a very simple page where users can see their wish-listed products.

**Profile Page:** This is a page where users can see their profile details, including subscription details and basic information.

- Users should be able to edit their profile. Since this is an e-commerce platform, there is no need for a profile picture.
- User should be displayed with subscription details like end date, plan name etc..

**Help and support page:** This page is for creating a help ticket. If users are facing any problems, they can raise a help ticket to communicate with the company.

- List all the tickets with filter options such as closed or not closed, and the ticket creation date.
- Each ticket should include a topic, ticket ID, and a detailed description of the issue.
- After ticket creation, both the admin and the user should be able to communicate with each other through a simple chat feature.

## Admin App

There should be multiple login levels: Super Admin, Manager, and Employee.

**Store management system:** This feature will allow users to manage different stores at various locations. Each store will include details such as location coordinates and store name.

- User should able add/update/delete store
- Users should be able to view a list of all stores with filtering options and pagination.
- Access
    - Only super admin have access

**Admin user access management system:** This feature is available only to the Super Admin, who can manage user access. While creating a Super Admin user, you can assign roles such as Super Admin, Manager, or Employee. An user will include details like name, email, password and store. (Users should be able to be assigned to a particular store, though this is not mandatory for the Super Admin)

- Ability to create new users with roles: Super Admin, Manager, Delivery Boy,and Employee.
- Ability to modify existing users’ roles.
- Ability to delete users.
- Ability to view and audit user activity logs.

**Category management system:** 

- Access
    - Super Admin: Add/update/delete
    - Manager: Update
    - Employee: View option only
- Users should be able to view the list with pagination and a search option.
- User should able to add/update/delete.

**Product management system:** This feature will allow users to manage products and update stock. Note: If a product has sub-products, stock updates should be applied to the sub-products instead. However, basic details like title, description, price, and multiple images, category (All products will connected to a category) should be provided for the main product.

- **Note**: Products are the same across all stores, but the stock quantity may vary depending on the store.
- By default, a store will be selected, but users should be able to change the selected store. The selected store will be affected when users update the stock.
- Users should be able to list products with filter options such as category, name, and description.
- User should able to add/update/delete product.
- Make sure to include the YouTube link when adding the product.
- The product will have different quality measurements such as KG, count, liter, etc. When the admin adds or updates a product, the user should be able to choose the desired quality measurement.
- Users should be able to update the stock quantity. (This stock should be automatically reduced when the customer makes a purchase.)
- Access
    - Super Admin: Add/update/delete/stoke update
    - Manager: Update/stoke update
    - Employee: view and stoke update only

**Sub-Product management system:** This feature will allow users to manage sub-products and update stock. Basic details like title, description, price, and multiple images, category (All sub-products will connected to a products) should be provided for the main product.

- **Note**: Sub-products are the same across all stores, but the stock quantity may vary depending on the store.
- By default, a store will be selected, but users should be able to change the selected store. The selected store will be affected when users update the stock.
- Users should be able to list products with filter options such as product, name, and description.
- User should able to add/update/delete sub-product
- Make sure to include the YouTube link when adding the product.
- The product will have different quality measurements such as KG, count, liter, etc. When the admin adds or updates a product, the user should be able to choose the desired quality measurement.
- Users should be able to update the stock quantity. (This stock should be automatically reduced when the customer makes a purchase.)
- Access
    - Super Admin: Add/update/delete/stoke update
    - Manager: Update/stoke update
    - Employee: view and stoke update only

**Customer management system:** This feature will allow user to manage customer. 

- List all customer with filter options like from to date range, phone number, name, subscribed.
- In the customer detail page, basic information such as the customer's name, phone number, and a list of addresses they have added should be displayed.
- In the customer details page, there should be a section displaying the referral coins earned by the user and a list of referred users.
- Access to all user roles

**Order management system:** This feature will enable users to manage all orders received on the platform. Users will also be able to update the status of each order. There should be an option to download the order report as a spreadsheet.

- List all orders with filter options, including date range (from and to), customer name, phone number, and order status (Order Received, Packed, Picked, Out for Delivery, Delivered).
- In the order details page, users should see customer details, the delivery address, order items, and order items price with tax and total amount.
- Users should be able to update the order status. **Note**: Only super admins have permission to update the delivery boy status to Picked, Out for Delivery, or Delivered.
- Access to all user roles.

**Revenue management system:** This feature will allow users to track transactions that occur on the platform and download transaction reports.

- List all transactions with filter options, including date range (from and to), customer name, phone number, and customer ID.
- Transactions should include details such as Customer Name, Amount, Gateway Charge, Total Amount to Settle, and Order ID.
- Sometimes, customers may choose cash on delivery, so the payment type should be displayed in the report.
- Access to only super admin

**Help ticket management system:** This feature will allow users to manage help tickets. Users can reply to raised tickets and close them once the issue is resolved.

- List all tickets with filter options including date range (from and to), customer name, customer phone number, and status (closed or open).
- Users should be able to chat with the customer who raised the ticket.
- Users should be able to close the ticket.
- Access to all user roles

**Subscription plan management system:** This feature will allow users to manage subscription plans. 

- User should able to add/update/delete the subscriptions.
- **Note:** If a user deletes their subscription, existing subscribers will retain their current subscription. Only new purchases will be affected, meaning that only new subscribers will be able to purchase new packages. (This have to discuss with clients)
- When adding a plan, users should input the Package Name, Package Description, Price, Cutoff Price, and select the product(s) included in this subscription. (All ready explained the subscription in customer section)
- Access to only super admin.

**Notification management system:** This feature allows users to send notifications to customers.

- Users should be able to send notifications to customers. When sending notifications, users should have the option to target specific audiences. Like ***(Have to discuss to client )***
- When sending a notification, users should input the title, description, and an image.
- List all sent notifications with filter options including date range (from and to). There should also be an option to resend a notification with updated content.
- Access to only super admin.

**Delivery type management system:** In this system, users will be able to toggle express delivery on or off and manage their delivery time slots.

- User should able to toggle express delivery to on or off.
- List all the available time slots with filter options, such as by store, from to date range.
- Users should be able to add, update, and delete time slots. Once a slot is added, it will be assigned to all dates. When adding a slot, users must input the start time, end time, and capacity value. This capacity value will decrease with each purchase. If the capacity reaches zero, customers will no longer be able to place orders for that slot.
- Access to only super admin.

**Basic settings management system:** Here, users can update some basic details that are core to the platform.

- User should able to add/update/delete the banners.
- Users should be able to add, update, and delete coupon codes. When creating a coupon code, users should be able to set rules such as 'First-Time Customer' or not. ***(Additional rules will be updated from the client side)***
- Users should be able to update the delivery charge.
- The user should be able to update both the value and the validity period of the coin.
- Users should be able to update the value of each referral coin. This is the amount that will be deducted when a customer uses their referral coins to purchase products. ***(We need to discuss with the client whether this coin value should also be deducted when purchasing a subscription.)***
- Users should be able to assign a product or category to express delivery.
- Access to only super admin.

## Delivery App

**Login Page:**

- Users should be able to log in with their assigned email id and password.

**Order Page**

- All admin-packed orders will be displayed here, based on the store the delivery user is working for.
- On the order detail page, users should be able to see the products and the delivery address.
- Users should be able to accept orders.
- There should be a map option for the delivery user to view all plotted orders with corresponding numbers. The delivery user can accept orders based on these numbers, allowing them to plan their route more efficiently. **Designer Note:** Refer to the Amazon delivery app for a similar feature.
- **Note:** Delivery users can accept multiple orders. From the delivery track page, users can change the status to "Out for Delivery" and mark each order as "Delivered." The advantage of this system is that users can accept multiple orders along the same route.
- Once the delivery person accepts the order, they can update the expected delivery time.
- The delivery person should be able to determine whether the customer has already paid or if they have chosen the cash on delivery option.
- Users should be able to cancel the order as long as it is not in the 'Out for Delivery' status.

---

### Test note doc (Reader please don’t care)

*Coin collection. system draft is not updated by client.* 

*Coupn code ruls also client should update.*

- Color of the design have to change (Blue in the main page)
- 1000 above 10 coins. An user can use only 50 coins at once purchase.
- One coupon code for one number
- Price limite for coupn code
- Couon code for expriy
- Offer for perticular product or cate.
- Testimonial
- Subcription icons in navi -
- Sucripotion is depended on store
- Subscription product should be seperate
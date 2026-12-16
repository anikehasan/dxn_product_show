# DXN Order Page

DXN পণ্যের ক্যাটালগ ও WhatsApp অর্ডার পেজ। চালাতে ফোল্ডারের `index.html` ব্রাউজারে খুলুন।

পণ্য যোগ করার পর অর্ডারে ডেলিভারি এলাকা বেছে নিন। ঢাকার মধ্যে ৳৭০ এবং ঢাকার বাইরে ৳১২০ চার্জ একবার যোগ হয়। পণ্যের মোট DP ও ডেলিভারি চার্জের যোগফল পেজে এবং WhatsApp মেসেজে দেখা যাবে।

## Edit করার জায়গা
- `products.js`: WhatsApp নম্বর, দোকানের নাম, ডেলিভারি এলাকা ও চার্জ, পণ্যের তথ্য
- `images/`: product এর ছবি (products.js এ যে নাম দেবে সেই নামে রাখবে)

## GitHub Pages এ live করা
1. GitHub এ নতুন repository বানাও
2. এই ফোল্ডারের সব ফাইল upload করো (index.html root এ থাকতে হবে)
3. Settings → Pages → Branch: main → / (root) → Save
4. কিছুক্ষণ পর link পাবে: https://USERNAME.github.io/REPO-NAME/

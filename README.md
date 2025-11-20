
# Answer To The Question 1 (differences between interfaces and types in TypeScript)

বড় প্রোজেক্টে যখন User, Product, Cart এর মতো object তৈরি করতে হয়, তখন interface অনেক বেশি কাজে আসে। interface ব্যবহার করলে একটা object কেমন হবে সেটা খুব পরিষ্কারভাবে বোঝা যায়, আর পরে চাইলে আরেকটা interface দিয়ে সেটাকে extend করাও খুব সহজ। ধরেন আমি একটা User interface বানালাম—তারপর যদি আলাদা permissions সহ AdminUser লাগে, আমি শুধু extends User দিয়ে বাড়তি জিনিস যোগ করে ফেলতে পারি। এতে টিমে সবাই কোড পড়ার সময় structure একদম পরিষ্কার বুঝতে পারে।
অন্যদিকে type => একটা মান কখন string হবে কখন number হবে, এরকম union বানাতে| আবার function এর type define করতে।interface একই নামে দুইবার লেখা হলে TypeScript এগুলো automatically right করে দেয়, যা কখনো কখনো ভালো, আবার কখনো ঝামেলা। কিন্তু type কখনো merge হয় না; একই নামে দুইটা দিলে সাথে সাথেই error। type এ overall খুব flexible—object, union, primitive সবই রাখা যায়। কিন্তু object design করার জন্য interface অনেক better।
যদি কোনো structure তৈরি করতে হয় তাহলে interface, আর যদি ছোট alias, union তাহলে type।

# Answer To The Question 2 ( difference between any, unknown, and never types in TypeScript)

any, unknown , এবং never হলো TypeScript-এ ৩ টাইপ। any হলো সবচেয়ে easy, যেখানে কোনো value রাখা যায় এবং টাইপস্ক্রিপ্ট কোনো alert দেয় না। এটি ব্যবহার করলে variable যেকোনো মান নিতে পারে, safety থাকে না। unknown হলো safe,যা any এর মতো হলেও value ব্যবহার করার আগে type check করা বাধ্যতামূলক। এটি কোডকে নিরাপদ রাখে এবং ভুল value ব্যবহারের সম্ভাবনা কমায়। never হলো এমন type যা কোনো value return করে না। এটি মূলত function এর জন্য ব্যবহৃত হয় যা কখনো সম্পূর্ণ হয় না।
পার্থক্য হলো, any সবচেয়ে ব্যবহার করা সহজ, কোনো value-ই দেওয়া যায়, কিন্তু এটি নিরাপদ নয়, তাই ভুল value দিলে কোনো সতর্কতা পাওয়া যায় না এবং কোড runtime-এ সমস্যা তৈরি করতে পারে। unknown ব্যবহার করার আগে অবশ্যই type চেক করতে হয় এটি secure এবং ব্যবহারকারীর দেওয়া value ধরন নিশ্চিত করার পরই কাজ করা যায়। never কোনো value return করে না, এটি শুধুমাত্র নির্দিষ্ট নিয়ন্ত্রণ বা error case ব্যবহৃত হয়, যেমন এমন function যা কখনো শেষ হয় না(infinite) বা সরাসরি error। 


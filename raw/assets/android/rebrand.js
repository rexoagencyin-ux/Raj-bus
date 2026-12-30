(() => {
  'use strict';

  // Ordered longest-first at compile time so multi-word names replace before substrings.
  const EN_MAP = [
    // Creator / branding removals
    ['Designed & built by Shantanu Yadav', 'Intercity Coach Edition'],
    ['DESIGN  \u2022  SHANTANU YADAV', 'EXPRESS  \u2022  INTERCITY COACH'],
    ['BY  SHANTANU  YADAV', 'INTERCITY  COACH'],
    ['DESIGNED & BUILT BY', 'INTERCITY EDITION'],
    ['Designed & built by', 'Edition'],
    ['By Shantanu Yadav', ''],
    ['Shantanu Yadav', ''],
    ['SHANTANU YADAV', ''],
    ['Shotbyjeett', ''],
    ['mpbussimulator.com', ''],

    // Shops, restaurants, dhabas, hotels
    ['Maa Karni Kripa Rajasthan Dhaba', 'Surya Highway Dhaba'],
    ['Satkar Pure Veg Punjabi Dhaba', 'Amrit Veg Highway Dhaba'],
    ['Raja The Dhaba & Faimli  Restorent', 'Royal Family Highway Dhaba'],
    ['Raja The Dhaba & Faimli Restorent', 'Royal Family Highway Dhaba'],
    ['Bhavani Resntorent', 'Shree Annapurna Restaurant'],
    ['TSH Hotel & Restaurant', 'Grand Highway Inn'],
    ['Hotel The Grand palace', 'The Crown Residency'],
    ['Hotel The Grand Palace', 'The Crown Residency'],
    ['Hotel Shikhar Palace', 'Summit Palace Hotel'],
    ['Hotel Raj Mahal', 'Imperial Palace Hotel'],
    ['Regenta Central Indore', 'Horizon Central Hotel'],
    ['Regenta Central', 'Horizon Central Hotel'],
    ['Indian Coffee House', 'Deccan Coffee Roasters'],
    ['Evergreen Restaurant', 'Green Valley Kitchen'],
    ['Nagraj Restaurant', 'Spice Route Bistro'],
    ['Mangalm Dhaba', 'Kisan Highway Dhaba'],
    ['Mangal Shri', 'Subh Sweets & Snacks'],
    ['Mukesh Hotel', 'Sunrise Family Inn'],
    ['Chin Dhaba', 'Pines Highway Dhaba'],
    ['Narmada Dhaba', 'Riverfront Dhaba'],
    ['Raji daba', 'Highway Spice Dhaba'],
    ['Payal Everfresh', 'FreshMart Bakery & Cafe'],

    // Fuel pumps & stations
    ['Param Fuels \u00b7 IndianOil', 'Apex Fuels \u00b7 Highway Stop'],
    ['Golden Fuels \u00b7 BPCL', 'Starline Fuels'],
    ['Hp petrom Pump -Dulichand', 'Metro Fuel Plaza'],
    ['Maikalsuta Fuel Pump', 'Summit Fuel Station'],
    ['Singhal Filling Station', 'Highway Energy Pump'],
    ['Sadguru Fuel Station', 'Horizon Fuel Plaza'],
    ['Hindustan Petroleum', 'National Fuel Hub'],
    ['Bharat petroieum', 'Crown Fuel Point'],
    ['Bharat Petroleum', 'Crown Fuel Point'],
    ['Giriraj Fuels', 'Ridgeway Fuels'],
    ['Golden Fuels', 'Starline Fuels'],
    ['Param Fuels', 'Apex Fuels'],
    ['Indian Oil', 'Prime Fuel Stop'],
    ['IndianOil', 'PrimeFuel'],
    ['Tez Fuels', 'Rapid Fuels'],
    ['Jio-bp', 'Vayu Energy'],

    // Hospitals, clinics, banks, schools, offices, religious places, retail
    ["Muskan Children's & General Hospital Bhopal", 'Sunrise General Hospital'],
    ['Verma Hospital and Fertility Centre', 'Lotus Care Hospital'],
    ['Agrawal Eye & Child Care Centre', 'ClearView Family Clinic'],
    ['Bank Of India - Bairagarh Branch', 'Apex Bank \u00b7 West Branch'],
    ['Madhya Pradesh Gramin Bank', 'Vindhya Rural Bank'],
    ['Cmas Koh E Fiza Hospital', 'Lakeview Medical Centre'],
    ['Maheshwari Nursing Home', 'Harmony Nursing Home'],
    ['Sunetra Eye Hospital', 'BrightSight Eye Hospital'],
    ['Jawahar Lal Nehru Agriculture', 'Vindhya Agri College'],
    ['Shaskiya  Madhyamik Shala', 'Central High School'],
    ['Shaskiya Madhyamik Shala', 'Central High School'],
    ['Hatkeshwar Super Bazaar', 'Metro Super Market'],
    ['Govt. Excellence School', 'Valley Model School'],
    ['Govt. Girls H.S. School', 'Crestwood Girls School'],
    ['Thikri Post Office', 'Kala Nagar Post Office'],
    ['Thikri Tehsil Office', 'Kala Nagar Civic Office'],
    ['Mayank Vastu Bhandar', 'Arjun Home & Kirana'],
    ['Shree Sai Hair Salon', 'Classic Cut Salon'],
    ['Hindustan Hardware', 'BuildRight Hardware'],
    ['Khandelwal Complex', 'Silverline Plaza'],
    ['New Apex Hospital', 'PrimeCare Hospital'],
    ['Shree Sewa Clinic', 'Wellness Care Clinic'],
    ['Madhumilan Mandir', 'Lotus Temple'],
    ['Harsiddhi Maiyya', 'Shakti Peeth Temple'],
    ['Sai Dwar Chaupati', 'Palm Gate Plaza'],
    ['Maa Vaishno Devi', 'Hilltop Shrine'],
    ['Hardev Hospital', 'Summit Hospital'],
    ['Lahar Hospital', 'Wave Park Hospital'],
    ['Gupta Hospital', 'CarePlus Hospital'],
    ['City Hospital', 'Metro General Hospital'],
    ['Max Hospital', 'Zenith Hospital'],
    ['Sai Baba Temple', 'Shanti Mandir'],
    ['Shiv Mandir', 'Neelkanth Temple'],
    ['Madni Textiles', 'Silk Loom Textiles'],
    ['Anjali Stores', 'Kiran General Store'],
    ['Shifa Medical', 'CareMed Pharmacy'],
    ['Sai Clinic', 'Hope Health Clinic'],
    ['HDFC Bank', 'Unity Bank'],
    ['ICICI Bank', 'Summit Bank'],
    ['BOI Bank', 'Civic Bank'],
    ['Sahara India', 'Pragati Finance'],
    ['Sage University', 'Horizon University'],
    ['Sadar Bazaar', 'Grand Central Bazaar'],
    ['Dadaji Market', 'Heritage Market'],
    ['Malhar Chowk', 'Royal Fountain Chowk'],
    ['Gandhi Chowk', 'Azad Square'],
    ['Geeta Bhawan', 'Harmony Hall'],
    ['Alav Chowk', 'Sunrise Square'],
    ['Gokul Nagar', 'Meadow Park'],
    ['Brajdham Colony', 'Silver Oak Colony'],
    ['Gopi Vihar', 'Amber Vihar'],
    ['Pragati Vihar', 'Emerald Vihar'],
    ['Aditya Cosmopolitan', 'Skyline Residency'],
    ['AiCTSL', 'VP Transit'],

    // Bus stands, squares, roads, suburbs
    ['Rajiv Gandhi Chauraha', 'Victory Circle'],
    ['Gangwal Bus Stand', 'Westgate Bus Terminal'],
    ['Sarvate Bus Stand', 'Central Bus Terminal'],
    ['Sarwate Bus Stand', 'Central Bus Terminal'],
    ['Bicholi Mardana', 'Maple Gardens'],
    ['Lasudiya Parmar', 'Oakwood Halt'],
    ['Baroda Arjun', 'Riverbend Halt'],
    ['Nayta Mundla', 'Eastgate Junction'],
    ['Dhamnod bypass', 'Keshavgarh Bypass'],
    ['Jabalpur bypass', 'Devgiri Bypass'],
    ['Gwalior bypass', 'Rajpur Bypass'],
    ['Vidisha bypass', 'Surya Nagar Bypass'],
    ['Rajendra Nagar', 'Shanti Nagar'],
    ['Tejaji Nagar', 'Saffron Hills'],
    ['Vijay Nagar', 'Metro Square'],
    ['Dewas Naka', 'Northgate Naka'],
    ['LIG Square', 'Civic Circle'],
    ['Bhawarkuan', 'College Square'],
    ['Bhawarkua', 'College Square'],
    ['Ganpati Ghat', 'Crescent Ghat'],
    ['Kshipra river', 'Nira River'],
    ['Kshipra', 'Nira River'],
    ['Ralamandal', 'Greenpeak'],
    ['Mayakhedi', 'Amberkhedi'],
    ['Bhanpur Road', 'Kiranpur Road'],
    ['Alirajpur Road', 'Neelgiri Road'],
    ['Maikal Road', 'Chandan Road'],
    ['Mandu Road', 'Fortview Road'],
    ['Patan Road', 'Vikas Nagar Road'],
    ['Raisen Road', 'Shikhar Road'],
    ['Timarni Road', 'Banyan Road'],
    ['Vidisha Road', 'Surya Road'],
    ['Jaisinagar turn', 'Palmridge Turn'],
    ['AB Road', 'Central Highway'],
    ['Harda Road', 'Riverbank Road'],
    ['Sai City', 'Lotus City'],
    ['Arandia', 'Ashokpur'],
    ['Kanadia', 'Kaveri Nagar'],
    ['Nipaniya', 'Neelpur'],
    ['Navlakha', 'Parkview'],
    ['Chaupati', 'Civic Plaza'],
    ['Sarvate', 'Central'],
    ['Sarwate', 'Central'],
    ['Madhumilan', 'Lotus Circle'],
    ['Palasia', 'Silver Square'],
    ['Manglia', 'Kaveri Crossing'],
    ['Chowpatty', 'Civic Plaza'],
    ['Choupaty', 'Civic Plaza'],

    // Regions & state
    ['Madhya Pradesh', 'Vindhya Pradesh'],
    ['Mahakoshal', 'Tejas Region'],
    ['Baghelkhand', 'Purva Hills'],
    ['Bundelkhand', 'Kashi Plains'],
    ['Narmadapuram', 'Pavan Valley'],
    ['Central MP', 'Central VP'],
    ['Western MP', 'Western VP'],
    ['Across MP', 'Across VP'],
    ['Explore MP', 'Explore VP'],
    ['Malwa', 'Deva Plateau'],
    ['Nimar', 'Surya Valley'],

    // Cities & towns (long/suffixed forms before base names)
    ['Sagar district', 'Sagarmatha District'],
    ['Shivpuri district', 'Shailpur District'],
    ['Bhopal West', 'Indrapur West'],
    ['Dhar South', 'Rudrapur South'],
    ['Gwalior South', 'Rajpur South'],
    ['Jhabua South', 'Mayurgarh South'],
    ['Rewa West', 'Chitrakoot West'],
    ['Satna East', 'Kaveripur East'],
    ['Satna South', 'Kaveripur South'],
    ['Sehore East', 'Anandpur East'],
    ['Dewas approach', 'Suryapur Approach'],
    ['Dewas bypass', 'Suryapur Bypass'],
    ['Raisen approach', 'Shikhar Approach'],
    ['Alirajpur', 'Neelgiri'],
    ['Bhedaghat', 'Marble Falls'],
    ['Bhitarwar', 'Bhimnagar'],
    ['Burhanpur', 'Amravali'],
    ['Chhatarpur', 'Chandanpur'],
    ['Chhindwara', 'Pinevalley'],
    ['Dharampuri', 'Devpuri'],
    ['Jabalpur', 'Devgiri'],
    ['Khargone', 'Kesar Nagar'],
    ['Khandwa', 'Kaverikund'],
    ['Maheshwar', 'Someshwar'],
    ['Narsinghpur', 'Narayanpur'],
    ['Pachmarhi', 'Mist Peak'],
    ['Pithampur', 'Techpur'],
    ['Rahatgarh', 'Ratan Fort'],
    ['Shajapur', 'Suryakot'],
    ['Shivpuri', 'Shailpur'],
    ['Singrauli', 'Sonnagar'],
    ['Tikamgarh', 'Tejgarh'],
    ['Unchehara', 'Udaynagar'],
    ['Ashoknagar', 'Aryanagar'],
    ['Balaghat', 'Bansighat'],
    ['Anuppur', 'Amarvat'],
    ['Barwani', 'Vallabhpuri'],
    ['Bhopal', 'Indrapur'],
    ['Barela', 'Bansgaon'],
    ['Bhabra', 'Bhavnagar East'],
    ['Dhamnod', 'Keshavgarh'],
    ['Dindori', 'Deogarh'],
    ['Gwalior', 'Rajpur'],
    ['Ichhawar', 'Ishapur'],
    ['Indore', 'Avantinagar'],
    ['Kasrawad', 'Kaligarh'],
    ['Khalghat', 'Sangam Ghat'],
    ['Kolaras', 'Kalyangarh'],
    ['Mandla', 'Meghpur'],
    ['Manpur', 'Madanpur'],
    ['Mandsaur', 'Manikpur'],
    ['Maihar', 'Mahadevpur'],
    ['Mauganj', 'Mayurganj'],
    ['Morena', 'Morpur'],
    ['Neemuch', 'Navpur'],
    ['Niwari', 'Nirmalpur'],
    ['Pandhurna', 'Panchpur'],
    ['Rajgarh', 'Ratanpur'],
    ['Ratlam', 'Rudranagar'],
    ['Sanchi', 'Stupa Hills'],
    ['Sanwer', 'Shankar Nagar'],
    ['Sehore', 'Anandpur'],
    ['Shahdol', 'Shantiniketan'],
    ['Sheopur', 'Shyam Nagar'],
    ['Simrol', 'Sunderpur'],
    ['Sonkatch', 'Sonpur'],
    ['Thikri', 'Kala Nagar'],
    ['Timarni', 'Tulsipur'],
    ['Ujjain', 'Avantika'],
    ['Umaria', 'Ujjwalpur'],
    ['Vidisha', 'Surya Nagar'],
    ['Bamor', 'Balpur'],
    ['Bargi', 'Bhimtal'],
    ['Betma', 'Belgaon'],
    ['Betul', 'Bhairavpur'],
    ['Bhind', 'Brijpur'],
    ['Damoh', 'Darbhang'],
    ['Datia', 'Devgarh'],
    ['Dewas', 'Suryapur'],
    ['Dhar', 'Rudrapur'],
    ['Guna', 'Gauripur'],
    ['Gujri', 'Gaurigaon'],
    ['Harda', 'Haripur'],
    ['Jhabua', 'Mayurgarh'],
    ['Jobat', 'Jagatpur'],
    ['Katni', 'Kamlapur'],
    ['Katra', 'Keshavpur'],
    ['Mandu', 'Fortview'],
    ['Mhow', 'Canton Hills'],
    ['Panna', 'Ratnagiri'],
    ['Patan', 'Vikas Nagar'],
    ['Raisen', 'Shikhar'],
    ['Rewa', 'Chitrakoot'],
    ['Sagar', 'Sagarmatha'],
    ['Satna', 'Kaveripur'],
    ['Seoni', 'Vanpur'],
    ['Sidhi', 'Suryapuri'],
    ['Agar', 'Aravalli'],
    ['Ashta', 'Anooppur'],
    ['Dodi', 'Devnagar'],
    ['Rau', 'Rosewood'],
    ['Begumganj', 'Bela Ganj'],
    ['Anjad', 'Amar Nagar'],
    ['Zirapur', 'Zaveripur'],
    ['Birsinghpur_Pali', 'Birpur_Pali'],
  ];

  // Hindi exact replacements (Unicode escapes avoid encoding mismatches)
  const HI_MAP = [
    ['\u0921\u093F\u091C\u093C\u093E\u0907\u0928 \u0914\u0930 \u0928\u093F\u0930\u094D\u092E\u093E\u0923: \u0936\u093E\u0902\u0924\u0928\u0941 \u092F\u093E\u0926\u0935', '\u0907\u0902\u091F\u0930\u0938\u093F\u091F\u0940 \u0915\u094B\u091A \u0938\u0902\u0938\u094D\u0915\u0930\u0923'],
    ['\u0936\u093E\u0902\u0924\u0928\u0941 \u092F\u093E\u0926\u0935', ''],
    ['\u092E\u0927\u094D\u092F \u092A\u094D\u0930\u0926\u0947\u0936', '\u0935\u093F\u0902\u0927\u094D\u092F \u092A\u094D\u0930\u0926\u0947\u0936'],
    ['\u0907\u0902\u0926\u094C\u0930', '\u0905\u0935\u0902\u0924\u093F\u0928\u0917\u0930'],
    ['\u0926\u0947\u0935\u093E\u0938', '\u0938\u0942\u0930\u094D\u092F\u092A\u0941\u0930'],
    ['\u092D\u094B\u092A\u093E\u0932', '\u0907\u0902\u0926\u094D\u0930\u092A\u0941\u0930'],
    ['\u0909\u091C\u094D\u091C\u0948\u0928', '\u0905\u0935\u0902\u0924\u093F\u0915\u093E'],
    ['\u0920\u0940\u0915\u0930\u0940', '\u0915\u0932\u093E \u0928\u0917\u0930'],
    ['\u091A\u094C\u092A\u093E\u091F\u0940', '\u0938\u093F\u0935\u093F\u0915 \u092A\u094D\u0932\u093E\u091C\u093C\u093E'],
    ['\u0928\u0935\u0932\u0916\u093E', '\u092A\u093E\u0930\u094D\u0915\u0935\u094D\u092F\u0942'],
    ['\u091C\u092C\u0932\u092A\u0941\u0930', '\u0926\u0947\u0935\u0917\u093F\u0930\u093F'],
    ['\u092E\u0902\u0921\u0932\u093E', '\u092E\u0947\u0918\u092A\u0941\u0930'],
    ['\u0917\u094D\u0935\u093E\u0932\u093F\u092F\u0930', '\u0930\u093E\u091C\u092A\u0941\u0930'],
    ['\u0936\u093F\u0935\u092A\u0941\u0930\u0940', '\u0936\u0948\u0932\u092A\u0941\u0930'],
    ['\u0930\u0940\u0935\u093E', '\u091A\u093F\u0924\u094D\u0930\u0915\u0942\u091F'],
    ['\u0938\u0924\u0928\u093E', '\u0915\u093E\u0935\u0947\u0930\u0940\u092A\u0941\u0930'],
    ['\u0938\u093E\u0917\u0930', '\u0938\u093E\u0917\u0930\u092E\u093E\u0925\u093E'],
    ['\u0927\u093E\u0930', '\u0930\u0941\u0926\u094D\u0930\u092A\u0941\u0930'],
    ['\u092E\u093E\u0902\u0921\u0942', '\u092B\u094B\u0930\u094D\u091F\u0935\u094D\u092F\u0942'],
    ['\u092C\u0921\u093C\u0935\u093E\u0928\u0940', '\u0935\u0932\u094D\u0932\u092D\u092A\u0941\u0930\u0940'],
    ['\u0916\u0932\u0918\u093E\u091F', '\u0938\u0902\u0917\u092E \u0918\u093E\u091F'],
    ['\u0927\u093E\u092E\u0928\u094B\u0926', '\u0915\u0947\u0936\u0935\u0917\u0922\u093C'],
    ['\u0917\u0941\u091C\u0930\u0940', '\u0917\u094C\u0930\u0940\u0917\u093E\u0901\u0935'],
    ['\u092E\u093E\u0928\u092A\u0941\u0930', '\u092E\u0926\u0928\u092A\u0941\u0930'],
    ['\u0930\u093E\u090A', '\u0930\u094B\u091C\u093C\u0935\u0941\u0921'],
    ['\u0938\u0930\u0935\u091F\u0947', '\u0938\u0947\u0902\u091F\u094D\u0930\u0932'],
    ['\u092E\u093E\u0902\u0917\u0932\u093F\u092F\u093E', '\u0915\u093E\u0935\u0947\u0930\u0940 \u0915\u094D\u0930\u0949\u0938\u093F\u0902\u0917'],
    ['\u0938\u0947\u091C \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940', '\u0939\u094B\u0930\u093E\u0907\u091C\u093C\u0928 \u092F\u0942\u0928\u093F\u0935\u0930\u094D\u0938\u093F\u091F\u0940'],
    ['\u0938\u0924\u094D\u0915\u093E\u0930 \u092A\u0902\u091C\u093E\u092C\u0940 \u0922\u093E\u092C\u093E', '\u0905\u092E\u0943\u0924 \u0935\u0947\u091C \u0922\u093E\u092C\u093E'],
    ['\u0939\u094B\u091F\u0932 \u0936\u093F\u0916\u0930 \u092A\u0948\u0932\u0947\u0938', '\u0938\u092E\u093F\u091F \u092A\u0948\u0932\u0947\u0938 \u0939\u094B\u091F\u0932'],
    ['\u0930\u0940\u091C\u0947\u0902\u091F\u093E \u0938\u0947\u0902\u091F\u094D\u0930\u0932', '\u0939\u094B\u0930\u093E\u0907\u091C\u093C\u0928 \u0938\u0947\u0902\u091F\u094D\u0930\u0932'],
    ['\u0938\u093E\u0908\u0902 \u0938\u093F\u091F\u0940', '\u0932\u094B\u091F\u0938 \u0938\u093F\u091F\u0940'],
    ['\u0930\u093E\u0932\u093E\u092E\u0902\u0921\u0932', '\u0917\u094D\u0930\u0940\u0928\u092A\u0940\u0915'],
    ['\u0915\u0928\u093E\u0921\u093C\u093F\u092F\u093E', '\u0915\u093E\u0935\u0947\u0930\u0940 \u0928\u0917\u0930'],
    ['\u0928\u093F\u092A\u093E\u0928\u093F\u092F\u093E', '\u0928\u0940\u0932\u092A\u0941\u0930'],
    ['\u0935\u093F\u091C\u092F \u0928\u0917\u0930', '\u092E\u0947\u091F\u094D\u0930\u094B \u0938\u094D\u0915\u094D\u0935\u093E\u092F\u0930'],
    ['\u0917\u0940\u0924\u093E \u092D\u0935\u0928', '\u0939\u093E\u0930\u094D\u092E\u0928\u0940 \u0939\u0949\u0932'],
    ['\u092A\u0932\u093E\u0938\u093F\u092F\u093E', '\u0938\u093F\u0932\u094D\u0935\u0930 \u0938\u094D\u0915\u094D\u0935\u093E\u092F\u0930'],
    ['\u092E\u0932\u094D\u0939\u093E\u0930 \u091A\u094C\u0915', '\u0930\u0949\u092F\u0932 \u091A\u094C\u0915'],
    ['\u0917\u093E\u0902\u0927\u0940 \u091A\u094C\u0915', '\u0906\u091C\u093C\u093E\u0926 \u091A\u094C\u0915'],
    ['\u0936\u093F\u0935 \u092E\u0902\u0926\u093F\u0930', '\u0928\u0940\u0932\u0915\u0902\u0920 \u092E\u0902\u0926\u093F\u0930'],
    ['\u0930\u093E\u091C\u0947\u0928\u094D\u0926\u094D\u0930 \u0928\u0917\u0930', '\u0936\u093E\u0902\u0924\u093F \u0928\u0917\u0930'],
    ['\u092E\u093E\u0932\u0935\u093E', '\u0926\u0947\u0935 \u092A\u0920\u093E\u0930'],
    ['\u0928\u093F\u092E\u093E\u0921\u093C', '\u0938\u0942\u0930\u094D\u092F \u0918\u093E\u091F\u0940'],
    ['\u092E\u0939\u093E\u0915\u094B\u0936\u0932', '\u0924\u0947\u091C\u0938 \u0915\u094D\u0937\u0947\u0924\u094D\u0930'],
    ['\u092C\u0918\u0947\u0932\u0916\u0902\u0921', '\u092A\u0942\u0930\u094D\u0935 \u092A\u0939\u093E\u0921\u093C\u0940'],
    ['\u092C\u0941\u0902\u0926\u0947\u0932\u0916\u0902\u0921', '\u0915\u093E\u0936\u0940 \u092E\u0948\u0926\u093E\u0928'],
    ['\u0928\u0930\u094D\u092E\u0926\u093E\u092A\u0941\u0930\u092E', '\u092A\u0935\u0928 \u0918\u093E\u091F\u0940'],
    ['\u0915\u094D\u0937\u093F\u092A\u094D\u0930\u093E', '\u0928\u0940\u0930\u093E'],
    ['\u0930\u093E\u092F\u0938\u0947\u0928', '\u0936\u093F\u0916\u0930'],
    ['\u0935\u093F\u0926\u093F\u0936\u093E', '\u0938\u0942\u0930\u094D\u092F \u0928\u0917\u0930'],
    ['\u0938\u0940\u0939\u094B\u0930', '\u0906\u0928\u0902\u0926\u092A\u0941\u0930'],
    ['\u0938\u093E\u0901\u091A\u0940', '\u0938\u094D\u0924\u0942\u092A \u0939\u093F\u0932\u094D\u0938'],
    ['\u0939\u0930\u0926\u093E', '\u0939\u0930\u093F\u092A\u0941\u0930'],
    ['\u091F\u093F\u092E\u0930\u0928\u0940', '\u0924\u0941\u0932\u0938\u0940\u092A\u0941\u0930'],
    ['\u091D\u093E\u092C\u0941\u0906', '\u092E\u092F\u0942\u0930\u0917\u0922\u093C'],
    ['\u0906\u0932\u0940\u0930\u093E\u091C\u092A\u0941\u0930', '\u0928\u0940\u0932\u0917\u093F\u0930\u093F'],
    ['\u092E\u0939\u0947\u0936\u094D\u0935\u0930', '\u0938\u094B\u092E\u0947\u0936\u094D\u0935\u0930'],
    ['\u0915\u0938\u0930\u093E\u0935\u0926', '\u0915\u093E\u0932\u0940\u0917\u0922\u093C'],
    ['\u092D\u0947\u0921\u093C\u093E\u0918\u093E\u091F', '\u092E\u093E\u0930\u094D\u092C\u0932 \u092B\u0949\u0932\u094D\u0938'],
    ['\u092A\u093E\u091F\u0928', '\u0935\u093F\u0915\u093E\u0938 \u0928\u0917\u0930'],
    ['\u0909\u091A\u0947\u0939\u0930\u093E', '\u0909\u0926\u092F\u0928\u0917\u0930'],
    ['\u092D\u093F\u0924\u0930\u0935\u093E\u0930', '\u092D\u0940\u092E\u0928\u0917\u0930'],
    ['\u092E\u0939\u0942', '\u0915\u0948\u0902\u091F\u0928 \u0939\u093F\u0932\u094D\u0938'],
    ['\u0930\u0924\u0932\u093E\u092E', '\u0930\u0941\u0926\u094D\u0930\u0928\u0917\u0930'],
    ['\u0916\u0930\u0917\u094B\u0928', '\u0915\u0947\u0938\u0930 \u0928\u0917\u0930'],
    ['\u0916\u0902\u0921\u0935\u093E', '\u0915\u093E\u0935\u0947\u0930\u0940\u0915\u0941\u0902\u0921'],
    ['\u0938\u093E\u0902\u0935\u0947\u0930', '\u0936\u0902\u0915\u0930 \u0928\u0917\u0930'],
    ['\u0938\u094B\u0928\u0915\u091A\u094D\u091B', '\u0938\u094B\u0928\u092A\u0941\u0930'],
    ['\u0906\u0937\u094D\u091F\u093E', '\u0905\u0928\u0942\u092A\u092A\u0941\u0930'],
    ['\u092A\u091A\u092E\u0922\u093C\u0940', '\u092E\u093F\u0938\u094D\u091F \u092A\u0940\u0915'],
    ['\u0921\u094B\u0921\u0940', '\u0926\u0947\u0935\u0928\u0917\u0930'],
    ['\u0932\u0938\u0942\u0921\u093C\u093F\u092F\u093E \u092A\u0930\u092E\u093E\u0930', '\u0913\u0915\u0935\u0941\u0921 \u0939\u0949\u0932\u094D\u091F'],
    ['\u092C\u0930\u094B\u0926\u093E \u0905\u0930\u094D\u091C\u0941\u0928', '\u0930\u093F\u0935\u0930\u092C\u0947\u0902\u0921 \u0939\u0949\u0932\u094D\u091F'],
    ['\u0928\u093E\u092F\u0924\u093E \u092E\u0941\u0902\u0921\u0932\u093E', '\u0908\u0938\u094D\u091F\u0917\u0947\u091F \u091C\u0902\u0915\u094D\u0936\u0928'],
    ['\u092C\u093F\u091A\u094C\u0932\u0940 \u092E\u0930\u094D\u0926\u093E\u0928\u093E', '\u092E\u0948\u092A\u0932 \u0917\u093E\u0930\u094D\u0921\u0928'],
    ['\u092E\u093E\u092F\u093E\u0916\u0947\u0921\u093C\u0940', '\u0905\u0902\u092C\u0930\u0916\u0947\u0921\u093C\u0940'],
    ['\u0905\u0930\u0902\u0921\u093F\u092F\u093E', '\u0905\u0936\u094B\u0915\u092A\u0941\u0930'],
    ['\u0924\u0947\u091C\u093E\u091C\u0940', '\u0938\u0948\u092B\u094D\u0930\u0928 \u0939\u093F\u0932\u094D\u0938'],
  ];

  // Build fast lookup tables & regexes
  const enDict = new Map();
  const enLower = new Map();
  const enUpper = new Map();
  for (const [k, v] of EN_MAP) {
    enDict.set(k, v);
    enLower.set(k.toLowerCase(), v);
    enUpper.set(k.toUpperCase(), v.toUpperCase());
  }
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const enKeys = [...EN_MAP].sort((a, b) => b[0].length - a[0].length).map(([k]) => esc(k));
  let EN_RE;
  try {
    EN_RE = new RegExp(`(?<![A-Za-z0-9])(?:${enKeys.join('|')})(?![A-Za-z0-9])`, 'gi');
  } catch {
    EN_RE = new RegExp(`\\b(?:${enKeys.join('|')})\\b`, 'gi');
  }

  const hiDict = new Map(HI_MAP);
  const hiKeys = [...HI_MAP].sort((a, b) => b[0].length - a[0].length).map(([k]) => esc(k));
  const HI_RE = new RegExp(hiKeys.join('|'), 'g');

  // Dynamic OSM shop/building suffix rewriting so even unmapped real-world shops get renamed
  const BRAND_NOISE_RE = /\b(?:SBI|HDFC|ICICI|PNB|BOB|BOI|AXIS|KOTAK|HPCL|BPCL|IOCL)\b/g;
  const HAS_UPPER_OR_HI = /[A-Za-z\u0900-\u097F]/;
  const REBRAND_CACHE = new Map();

  function rebrand(value) {
    if (typeof value !== 'string' || value.length < 3 || !HAS_UPPER_OR_HI.test(value)) return value;
    const hit = REBRAND_CACHE.get(value);
    if (hit !== undefined) return hit;
    // Skip URLs and asset paths
    if (/^(?:https?:|blob:|data:|\/?assets\/|\.?\/game\/|\/android\/)/i.test(value)) return value;
    let out = value;
    if (EN_RE.test(out)) {
      EN_RE.lastIndex = 0;
      out = out.replace(EN_RE, m => {
        if (enDict.has(m)) return enDict.get(m);
        if (m === m.toUpperCase() && enUpper.has(m)) return enUpper.get(m);
        return enLower.get(m.toLowerCase()) ?? m;
      });
    }
    if (/[\u0900-\u097F]/.test(out)) {
      out = out.replace(HI_RE, m => hiDict.get(m) ?? m);
    }
    if (out !== value) {
      out = out.replace(/\s{2,}(?=[\u00b7|,]|$)/g, ' ');
    }
    if (REBRAND_CACHE.size >= 2500) REBRAND_CACHE.clear();
    REBRAND_CACHE.set(value, out);
    return out;
  }

  // Expose helper for OSM combine() worker & game modules
  globalThis.mpRebrandText = rebrand;
  globalThis.mpRebrandOsmElement = function (el) {
    const tags = el && el.tags;
    if (!tags) return;
    for (const key of ['name', 'name:en', 'name:hi', 'alt_name', 'short_name', 'brand', 'operator', 'addr:city', 'addr:street']) {
      if (typeof tags[key] === 'string') {
        tags[key] = rebrand(tags[key]);
      }
    }
    // Rename any generic unmapped shops/buildings with clean fictional brand names
    if ((tags.shop || tags.amenity === 'restaurant' || tags.amenity === 'cafe' || tags.amenity === 'bank' ||
         tags.amenity === 'hospital' || tags.amenity === 'clinic' || tags.amenity === 'pharmacy' ||
         tags.amenity === 'fuel' || tags.tourism === 'hotel' || tags.building === 'commercial' ||
         tags.building === 'retail') && typeof tags.name === 'string') {
      tags.name = tags.name.replace(BRAND_NOISE_RE, 'VP');
    }
  };

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // Patch Canvas 2D text drawing so 3D shopfronts, road signs, LED destination boards, and cards update seamlessly
  const proto = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  if (proto && !proto.__mpRebranded) {
    proto.__mpRebranded = true;
    for (const fn of ['fillText', 'strokeText', 'measureText']) {
      const orig = proto[fn];
      if (typeof orig !== 'function') continue;
      proto[fn] = function (text) {
        if (typeof text === 'string') {
          const next = rebrand(text);
          if (next !== text) arguments[0] = next;
        }
        return orig.apply(this, arguments);
      };
    }
  }

  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CANVAS', 'SVG', 'PATH', 'USE', 'SYMBOL', 'DEFS', 'VIDEO', 'AUDIO', 'INPUT']);

  // Hide any stray author photo element if dynamically inserted
  function scrubNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const next = rebrand(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (SKIP_TAGS.has(tag)) return;
    if (tag === 'IMG') {
      const src = node.getAttribute('src') || '';
      if (/(?:seated|outdoor)\.webp/i.test(src)) {
        node.remove();
      }
      return;
    }
    if (node.hasAttribute && node.hasAttribute('alt')) {
      const alt = node.getAttribute('alt');
      const nextAlt = rebrand(alt);
      if (nextAlt !== alt) node.setAttribute('alt', nextAlt);
    }
    if (node.hasAttribute && node.hasAttribute('title')) {
      const title = node.getAttribute('title');
      const nextTitle = rebrand(title);
      if (nextTitle !== title) node.setAttribute('title', nextTitle);
    }
    if (node.hasAttribute && node.hasAttribute('aria-label')) {
      const lbl = node.getAttribute('aria-label');
      const nextLbl = rebrand(lbl);
      if (nextLbl !== lbl) node.setAttribute('aria-label', nextLbl);
    }
    let c = node.firstChild;
    while (c) {
      const nextSibling = c.nextSibling;
      scrubNode(c);
      c = nextSibling;
    }
  }

  function startObserver() {
    let scrubbing = false;
    try {
      if (document.title) document.title = rebrand(document.title);
      if (document.body) scrubNode(document.body);
    } catch {}
    const observer = new MutationObserver(mutations => {
      if (scrubbing) return;
      scrubbing = true;
      try {
        for (const m of mutations) {
          if (m.type === 'characterData') {
            const next = rebrand(m.target.nodeValue);
            if (next !== m.target.nodeValue) m.target.nodeValue = next;
          } else if (m.type === 'childList') {
            for (const added of m.addedNodes) scrubNode(added);
          }
        }
      } catch {} finally {
        scrubbing = false;
      }
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }
})();

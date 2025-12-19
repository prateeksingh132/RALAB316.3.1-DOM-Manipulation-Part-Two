
//////////////////////////////////// RALAB 316.3.1 

console.log("\n");
console.log("////////////// R-ALAB 316.3.1: DOM Manipulation (Part Two) ////////////// ");
console.log("\n");

// Part 1: Getting Started: DONE. Copied from ALAB316.1.1, integrated with Part 3 and 4
console.log("////////////// Part 1: Getting Started: DONE. //////////////");
console.log("\n");
console.log("Copied from ALAB316.1.1, integrated with Part 3 and 4  ");
console.log("\n");

// Part 2: Adding Additional HTML and CSS - DONE
console.log("////////////// Part 2: Adding Additional html and css - DONE  //////////////");
console.log("\n");


////////////////// Part 3: Creating the submenu. Has my code from ALAB316.1.1
console.log("////////////// Part 3: Creating the submenu. ////////////// ");
console.log("\n");

// Select and cache the <main> element in a variable named mainEl.
let mainEl = document.querySelector('main');

// Set the background color of mainEl to the value stored in the --main-bg CSS custom property.
// we need var() function to access the root variaable with '--': https://www.w3schools.com/css/css3_variables_javascript.asp
mainEl.style.backgroundColor = 'var(--main-bg)';

// Set the content of mainEl to <h1>DOM Manipulation</h1>.
mainEl.innerHTML = '<h1>DOM Manipulation</h1>';

// Add a class of flex-ctr to mainEl.
mainEl.classList.add('flex-ctr');

// Select and cache the <nav id="top-menu"> element in a variable named topMenuEl.
let topMenuEl = document.getElementById('top-menu');
// Select and cache the <nav id="sub-menu"> element in a variable named subMenuEl.
let subMenuEl = document.getElementById('sub-menu');

// Set the height of the topMenuEl element to be 100%.
topMenuEl.style.height = '100%';
// Set the height subMenuEl element to be "100%".
subMenuEl.style.height = '100%';

// Set the background color of topMenuEl to the value stored in the --top-menu-bg CSS custom property.
topMenuEl.style.backgroundColor = 'var(--top-menu-bg)';
// Set the background color of subMenuEl to the value stored in the --sub-menu-bg CSS custom property.
subMenuEl.style.backgroundColor = 'var(--sub-menu-bg)';

// Add a class of flex-around to topMenuEl.
topMenuEl.classList.add('flex-around');
// Add the class of flex-around to the subMenuEl element.
subMenuEl.classList.add('flex-around');

// Set the CSS position property of subMenuEl to the value of absolute.
subMenuEl.style.position = 'absolute';
// Set the CSS top property of subMenuEl to the value of 0.
subMenuEl.style.top = '0';



/////////////////// Part 4: Adding Menu Interaction, some portion of part 5 are in this section as well
console.log("////////////// Part 4: Adding Menu Interaction ////////////// ");
console.log("\n");
console.log("////////////// some portion of part 5 (submenu) are in this section as well ////////////// ");
console.log("\n");

// Menu data structure
// NOTE: the 'about' doesnt have sublinks while others have sublinks.
var menuLinks = [
  { text: 'about', href: '/about' },
  {
    text: 'catalog', href: '#', subLinks: [
      { text: 'all', href: '/catalog/all' },
      { text: 'top selling', href: '/catalog/top' },
      { text: 'search', href: '/catalog/search' },
    ]
  },
  {
    text: 'orders', href: '#', subLinks: [
      { text: 'new', href: '/orders/new' },
      { text: 'pending', href: '/orders/pending' },
      { text: 'history', href: '/orders/history' },
    ]
  },
  {
    text: 'account', href: '#', subLinks: [
      { text: 'profile', href: '/account/profile' },
      { text: 'sign out', href: '/account/signout' },
    ]
  },
];

// Iterate over the entire menuLinks array and for each "link" object:
for (let link of menuLinks) {
  // Create an <a> element.
  let aElement = document.createElement('a');
  // On the new element, add an href attribute with its value set to the href property of the "link" object.
  aElement.setAttribute('href', link.href);
  // Set the new element's content to the value of the text property of the "link" object.
  aElement.textContent = link.text;
  // Append the new element to the topMenuEl element.
  topMenuEl.appendChild(aElement);
}


// LOGIC: follow step by step process from the assignment doc.
// part 4, step 1: Select and cache the all of the <a> elements inside of topMenuEl in a variable named topMenuLinks.
let topMenuLinks = document.querySelectorAll('a');

// part 4 , step 2 : Attach a delegated 'click' event listener to topMenuEl.
topMenuEl.addEventListener("click", delegatedClick);

function delegatedClick(event) {
  // LOGIC: we are handling the topmenu links in this event listener. 
  // LOGIC: follow step by step process from the assignment doc.

  // //// TESTING
  // console.log('TESTING: event: ', event);
  ////

  // a. The first line of code of the event listener function should call the event object's preventDefault() method.
  event.preventDefault();
  // b. The second line of code of the function should immediately return if the element clicked was not an <a> element.
  if (event.target.localName != 'a') {
    return;
  }

  // c. Log the content of the <a> to verify the handler is working.
  console.log(event.target.textContent);

  // //// TESTING
  // console.log('TESTING: ', event.target.classList);
  ////

  // From assignment doc: Now that we have references to each of these links, and a registered event listener, we will want to add a toggled "active" state to each menu item, showing whether or not it is currently selected:
  // 1. The event listener should add the active class to the <a> element that was clicked, unless it was already active, in which case it should remove it.
  // 2. The event listener should remove the active class from each other <a> element in topMenuLinks - whether the active class exists or not.



  ////// TESTING
  // console.log('TESTING: BEFORE CLICK: event.target.classList.contains active: ', event.target.classList.contains('active'));
  ////

  // part 4 step 3: first check if the link which is clicked is active or not
  // if YES
  if (event.target.classList.contains('active')) {
    // a. then first, remove the active class
    event.target.classList.remove('active');
    // b. remove the active class from each other <a> element in topMenuLinks - whether the active class exists or not.

    // from Part 5: since we removed active class for topmenu, we must also hide its submenu
    subMenuEl.style.top = '0';

    // c. remove active from other links as well
    for (let link of topMenuLinks) {
      link.classList.remove('active'); // it wont throw error even if it exists or not (mentioned in assignment doc)
    }

    ////// TESTING
    // console.log('TESTING: event.target.classList.contains active: ', event.target.classList.contains('active'));
    ////

  } else { // if NO,
    // again, remove the active class from each other <a> element in topMenuLinks - whether the active class exists or not.
    for (let link of topMenuLinks) {
      link.classList.remove('active'); // it wont throw error even if it exists or not (mentioned in assignment doc)
    }

    // then add active class to the link that was clicked
    event.target.classList.add('active');

    ////// TESTING
    // console.log('TESTING: AFTER CLICK: event.target.classList.contains active: ', event.target.classList.contains('active'));
    ////

    // I should also add submenu logic here, to show or to hide it. READ PART 5 AGAIN, especially 1. and the buildsubmenu function section. once topmenu link is active, it should find its sublink, slide the submenu down, build it using buildSubmenu function (from part 5)
    // SUBMENU LOGIC: at this point, i know which button is clicked. so iterate through menulink now to find which one has sublinks (properties)
    // SUBMENU LOGIC: if FOUND: then slide the submenu down. call the helper function (buildsubmenu) to put right items inside (like search, top, selling etc)
    // SUBMENU LOGIC: if NOT FOUND: only one item 'about' doesnt have sublinks. so the sublink stays closed, which means style.top=0 for it.
    // SUBMENU LOGIC: look at assignment doc, PART 5, first section and create it step by step. test it out too.

    // SUBMENU LOGIC: Step 1
    // iterate through menulink now to find which one has sublinks (properties)
    // but first, i need to find the object from menuLink (for the link which we clicked)
    let linkData = null;
    for (let link of menuLinks) {
      if (link.text === event.target.textContent) { // finding if the clicked link is about, catalog, orders or account
        linkData = link; // store the object data of that particular link (from menulinks) into linkdata
        break; // get out of this loop once found
      }
    }

    // so now, i have the object info from menulinks for the clicked link
    // lets find if the clicked link has sublinks properties
    if (linkData && linkData.subLinks) { // if we find the toplink and also its sublinks. I need to add linkData as well in the conditional statement specifically for 'about' link
      // then show the submenu
      subMenuEl.style.top = '100%';

      // from part 5, i also need to build the submenu items dynamically (from assignment doc). so, it should be done here
      buildSubmenu(linkData.subLinks);
    } else { // if sublinks are not found -  'about' link
      // then hide the submenu
      subMenuEl.style.top = '0';

      ////// FROM PART 5, see second section, for 'about' link
      // From assignment doc: If the ABOUT link is clicked, an <h1>About</h1> should be displayed.
      // so i have to make sure that when i click about link, ABOUT should be displayed in the main element, 
      // i dont have to do that with any other top menu links
      mainEl.innerHTML = '<h1>About</h1>';
    }


  }



}

//////// HELPER FUNCTION
// from part 5, helper Function to build the submenu
// From assignment doc: The submenu needs to be dynamic based on the clicked link. To facilitate that, we will create a helper function called buildSubmenu that does the following:
function buildSubmenu(subLinks) {

  // 1. Clear current contents of subMenuEl
  subMenuEl.innerHTML = '';
  // 2. Iterate over the subLinks array, passed as an argument, and for each "link" object:
  for (let i = 0; i < subLinks.length; i++) {
    // a. Create an <a> element.
    let link = document.createElement('a');
    // b. Add an href attribute to the <a>, with the value set by the href property of the "link" object.
    link.setAttribute('href', subLinks[i].href);
    // c. Set the element's content to the value of the text property of the "link" object.
    link.textContent = subLinks[i].text;
    // d. Append the new element to the subMenuEl.
    subMenuEl.appendChild(link);

  }
}

console.log('\n');

/////////////////// Part 5: Adding Menu Interaction, some portion of part 5 are in part 4 section
console.log("////////////// Part 5: Adding Menu Interaction ////////////// ");
console.log("\n");
console.log("////////////// some portion of part 5 (submenu) are in part 4 section ////////////// ");
console.log("\n");


console.log("From assignment doc: The menu is almost complete! Now, we need to add interactions to the submenu items themselves:");
console.log("\n");

// 1. Attach a delegated 'click' event listener to subMenuEl.
subMenuEl.addEventListener('click', delegatedSubmenuClick);

function delegatedSubmenuClick(event) {
  ////// TESTING
  // console.log('TESTING: ', event);
  ////

  // a. The first line of code of the event listener function should call the event object's preventDefault() method.
  event.preventDefault();
  // b. The second line of code within the function should immediately return if the element clicked was not an <a> element.
  if (event.target.localName != 'a') {
    return;
  }
  // c. Log the content of the <a> to verify the handler is working.
  console.log(event.target.textContent);

  // 2. Next, the event listener should set the CSS top property of subMenuEl to 0.
  subMenuEl.style.top = '0';

  // 3. Remove the active class from each <a> element in topMenuLinks.
  for (let link of topMenuLinks) {
    link.classList.remove('active'); // it wont throw error even if it exists or not (mentioned in assignment doc)
  }

  // 4. Update the contents of mainEl, within an <h1>, to the contents of the <a> element clicked within subMenuEl.
  mainEl.innerHTML = '<h1>' + event.target.textContent + '</h1>';

  // 5. If the ABOUT link is clicked, an <h1>About</h1> should be displayed.
  // well, we are handling submenu items in this event listener. the about link doesnt have submenu, so its logic wont come here. it should be in the topmenu click event above
  // so i have created logic for 'about' link in the delegatedClick() handler function above
}


console.log('\n');

/////////////////////////////////////////////////////////////////

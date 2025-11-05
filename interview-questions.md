# jQuery Interview Questions

## Basic Questions

### 1. What is jQuery?

**Answer:**
jQuery is a fast, lightweight, and feature-rich JavaScript library that simplifies HTML document traversal, event handling, animating, and AJAX interactions. It provides a simple API that works across different browsers.

### 2. What is the difference between `$()` and `jQuery()`?

**Answer:**
`$` is an alias for `jQuery`. They are the same function. Some developers use `jQuery()` to avoid conflicts with other libraries that might use `$`.

```javascript
$('#element') === jQuery('#element')  // true
```

### 3. What is `$(document).ready()` and why is it important?

**Answer:**
`$(document).ready()` ensures that code executes only after the DOM is fully loaded. This prevents errors from trying to manipulate elements that don't exist yet.

```javascript
$(document).ready(function() {
    // Code here runs when DOM is ready
});

// Shorthand
$(function() {
    // Same as above
});
```

### 4. What is the difference between `.html()`, `.text()`, and `.val()`?

**Answer:**
- `.html()` - Gets/sets HTML content (including tags)
- `.text()` - Gets/sets text content (text only, no HTML)
- `.val()` - Gets/sets the value of form elements (inputs, selects, etc.)

```javascript
$('#element').html('<strong>Bold</strong>');  // Sets HTML
$('#element').text('<strong>Bold</strong>');  // Sets text (shows tags as text)
$('#input').val('Hello');  // Sets value
```

---

## Selectors Questions

### 5. What are the different types of selectors in jQuery?

**Answer:**
- **ID selector**: `$('#id')`
- **Class selector**: `$('.class')`
- **Element selector**: `$('div')`
- **Attribute selector**: `$('[name="email"]')`
- **Pseudo-selector**: `$('li:first')`
- **Multiple selector**: `$('div, p, .class')`

### 6. What is the difference between `$('div.class')` and `$('div .class')`?

**Answer:**
- `$('div.class')` - Selects div elements that have the class 'class'
- `$('div .class')` - Selects elements with class 'class' that are descendants of div elements

### 7. How do you select the first and last element?

**Answer:**
```javascript
$('li').first();  // First element
$('li').last();   // Last element
$('li:first');    // Alternative syntax
$('li:last');     // Alternative syntax
```

### 8. What is the difference between `.find()` and `.children()`?

**Answer:**
- `.find()` - Finds all descendants (children, grandchildren, etc.) matching the selector
- `.children()` - Finds only direct children matching the selector

```javascript
// .find() gets all descendants
$('#parent').find('.child');  // Gets all .child elements inside #parent

// .children() gets only direct children
$('#parent').children('.child');  // Gets only direct children with .child
```

---

## DOM Manipulation Questions

### 9. What is the difference between `.append()` and `.prepend()`?

**Answer:**
- `.append()` - Adds content at the end (last child)
- `.prepend()` - Adds content at the beginning (first child)

```javascript
$('#parent').append('<div>Last</div>');    // Adds at end
$('#parent').prepend('<div>First</div>');   // Adds at beginning
```

### 10. What is the difference between `.remove()` and `.detach()`?

**Answer:**
- `.remove()` - Removes element and all its data/events
- `.detach()` - Removes element but keeps data/events (can be reinserted later)

```javascript
var $element = $('#element').detach();  // Can be reinserted with data intact
$('#element').remove();  // Permanently removed
```

### 11. What is the difference between `.empty()` and `.remove()`?

**Answer:**
- `.empty()` - Removes all child elements but keeps the parent element
- `.remove()` - Removes the element itself and everything inside

```javascript
$('#parent').empty();    // Removes children, keeps #parent
$('#parent').remove();   // Removes #parent and everything inside
```

### 12. What is the difference between `.html()` and `.text()`?

**Answer:**
- `.html()` - Gets/sets HTML content (interprets HTML tags)
- `.text()` - Gets/sets text content (treats everything as plain text)

```javascript
$('#element').html('<strong>Bold</strong>');  // Creates bold text
$('#element').text('<strong>Bold</strong>');  // Shows literal text "<strong>Bold</strong>"
```

---

## Events Questions

### 13. What is event delegation and why is it important?

**Answer:**
Event delegation attaches an event handler to a parent element that handles events from child elements (even those added dynamically). This is more efficient and works with dynamically added elements.

```javascript
// Event delegation - works with dynamic elements
$(document).on('click', '.button', function() {
    // Handles clicks on all .button elements, even ones added later
});

// Without delegation - doesn't work with dynamic elements
$('.button').click(function() {
    // Only works for elements that exist when this code runs
});
```

### 14. What is the difference between `.click()` and `.on('click')`?

**Answer:**
- `.click()` - Shorthand for `.on('click')`, but only works with existing elements
- `.on('click')` - More flexible, can use delegation for dynamic elements

```javascript
// .click() - simple
$('#button').click(function() { /* ... */ });

// .on('click') - more flexible
$('#button').on('click', function() { /* ... */ });
$(document).on('click', '.button', function() { /* ... */ });  // Delegation
```

### 15. How do you prevent default behavior and stop event propagation?

**Answer:**
```javascript
$('#link').click(function(event) {
    event.preventDefault();      // Prevents default action (e.g., link navigation)
    event.stopPropagation();     // Stops event bubbling
    event.stopImmediatePropagation();  // Stops other handlers from running
});
```

### 16. What is the difference between `.bind()`, `.live()`, `.delegate()`, and `.on()`?

**Answer:**
- `.bind()` - Old method, attaches handler directly (deprecated)
- `.live()` - Old method for delegation (deprecated)
- `.delegate()` - Older method for delegation (deprecated)
- `.on()` - Modern method, replaces all of the above (use this!)

```javascript
// Modern way - use .on()
$(document).on('click', '.button', function() { /* ... */ });
```

---

## AJAX Questions

### 17. What are the different jQuery AJAX methods?

**Answer:**
- `$.get()` - GET request
- `$.post()` - POST request
- `$.getJSON()` - GET request expecting JSON
- `$.ajax()` - Full control AJAX method
- `$.load()` - Load HTML into element

### 18. How do you handle AJAX errors?

**Answer:**
```javascript
$.ajax({
    url: 'api/endpoint',
    method: 'GET',
    success: function(data) {
        // Handle success
    },
    error: function(xhr, status, error) {
        console.log('Error:', error);
        console.log('Status:', status);
        console.log('Response:', xhr.responseText);
    }
});

// Or with promises
$.ajax({url: 'api/endpoint'})
    .done(function(data) { /* success */ })
    .fail(function(xhr) { /* error */ });
```

### 19. What is the difference between `$.get()` and `$.ajax()`?

**Answer:**
- `$.get()` - Shorthand for GET requests, simpler syntax
- `$.ajax()` - Full control, can set all options (method, headers, timeout, etc.)

```javascript
// $.get() - simple
$.get('url', function(data) { /* ... */ });

// $.ajax() - full control
$.ajax({
    url: 'url',
    method: 'GET',
    timeout: 5000,
    headers: {'Authorization': 'Bearer token'}
});
```

---

## Advanced Questions

### 20. How do you chain jQuery methods?

**Answer:**
jQuery methods return the jQuery object, allowing method chaining:

```javascript
$('#element')
    .addClass('active')
    .css('color', 'red')
    .text('Hello')
    .fadeIn(500);
```

### 21. What is the difference between `.each()` and `$.each()`?

**Answer:**
- `.each()` - Iterates over jQuery object (elements)
- `$.each()` - Utility function that iterates over arrays/objects

```javascript
// .each() - for jQuery objects
$('li').each(function(index, element) {
    console.log($(element).text());
});

// $.each() - for arrays/objects
$.each(['a', 'b', 'c'], function(index, value) {
    console.log(value);
});
```

### 22. How do you stop an animation?

**Answer:**
```javascript
$('#element').stop();              // Stop current animation
$('#element').stop(true);           // Stop and clear queue
$('#element').stop(true, true);     // Stop, clear queue, jump to end
```

### 23. What is the difference between `.show()` and `.fadeIn()`?

**Answer:**
- `.show()` - Shows element immediately or with slide effect
- `.fadeIn()` - Shows element with fade effect

```javascript
$('#element').show();      // Immediate or slide
$('#element').fadeIn();    // Fade effect
```

### 24. How do you check if an element exists?

**Answer:**
```javascript
if ($('#element').length > 0) {
    // Element exists
}

// Or shorter
if ($('#element').length) {
    // Element exists
}
```

### 25. What is the difference between `.width()` and `.css('width')`?

**Answer:**
- `.width()` - Returns numeric value (e.g., 200) without units
- `.css('width')` - Returns string value with units (e.g., "200px")

```javascript
var width = $('#element').width();        // 200 (number)
var widthCss = $('#element').css('width'); // "200px" (string)
```

---

## Performance Questions

### 26. How do you optimize jQuery performance?

**Answer:**
- Cache selectors: `var $element = $('#id')`
- Use specific selectors: `$('#container .class')`
- Use ID selectors when possible (fastest)
- Use event delegation for dynamic elements
- Chain operations when possible
- Limit DOM queries

### 27. Why should you cache jQuery selectors?

**Answer:**
Querying the DOM is expensive. Caching selectors avoids repeated queries:

```javascript
// Bad: Queries DOM 3 times
$('#element').addClass('active');
$('#element').css('color', 'red');
$('#element').text('Hello');

// Good: One query, reuse variable
var $element = $('#element');
$element.addClass('active');
$element.css('color', 'red');
$element.text('Hello');
```

---

## Comparison Questions

### 28. When would you use jQuery vs vanilla JavaScript?

**Answer:**
**Use jQuery when:**
- Working with legacy codebases
- Need cross-browser support for older browsers
- Quick prototyping
- Team is already familiar with jQuery

**Use vanilla JavaScript when:**
- Modern projects targeting modern browsers
- Bundle size is critical
- Using modern frameworks (React, Vue, etc.)
- Want better performance

### 29. How would you convert this jQuery code to vanilla JavaScript?

**jQuery:**
```javascript
$('#button').click(function() {
    $('#result').text('Clicked!');
});
```

**Vanilla JavaScript:**
```javascript
document.getElementById('button').addEventListener('click', function() {
    document.getElementById('result').textContent = 'Clicked!';
});
```

---

## Practical Coding Questions

### 30. Write code to add a click handler to all buttons that logs their text

**Answer:**
```javascript
$('button').click(function() {
    console.log($(this).text());
});
```

### 31. Write code to toggle a class on click using event delegation

**Answer:**
```javascript
$(document).on('click', '.toggle-button', function() {
    $('#target').toggleClass('active');
});
```

### 32. Write code to make an AJAX call and update the DOM

**Answer:**
```javascript
$.get('api/data', function(data) {
    $('#result').html(data.message);
}).fail(function() {
    $('#result').html('Error loading data');
});
```

---

## Tips for Interview

1. **Understand the basics**: Know selectors, DOM manipulation, events, AJAX
2. **Know when to use delegation**: Critical for dynamic content
3. **Understand performance**: Caching, specific selectors, etc.
4. **Practice coding**: Be able to write jQuery code on the spot
5. **Know alternatives**: Understand jQuery vs vanilla JS trade-offs
6. **Be honest**: If you don't know something, say so and explain how you'd find out

Good luck! 🚀


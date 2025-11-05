# jQuery Comprehensive Guide - Interview Preparation

## Table of Contents

1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Selectors](#selectors)
4. [DOM Manipulation](#dom-manipulation)
5. [Events](#events)
6. [AJAX](#ajax)
7. [Effects and Animations](#effects-and-animations)
8. [DOM Traversal](#dom-traversal)
9. [Utilities](#utilities)
10. [Performance Tips](#performance-tips)
11. [jQuery vs Vanilla JavaScript](#jquery-vs-vanilla-javascript)

---

## Introduction

jQuery is a fast, small, and feature-rich JavaScript library. It simplifies HTML document traversal, event handling, animating, and AJAX interactions.

### Why jQuery?

- **Simplifies DOM manipulation**: Write less code
- **Cross-browser compatibility**: Handles browser differences
- **Large plugin ecosystem**: Extend functionality easily
- **Easy to learn**: Intuitive API

### When to Use jQuery

- Legacy codebases already using jQuery
- Quick prototyping
- When you need cross-browser support for older browsers

### When NOT to Use jQuery

- Modern projects (use vanilla JS or frameworks)
- When bundle size matters significantly
- Modern browsers (vanilla JS is sufficient)

---

## Getting Started

### Including jQuery

**CDN (Recommended for learning):**
```html
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
```

**Local file:**
```html
<script src="js/jquery-3.7.1.min.js"></script>
```

### Document Ready

Always wait for DOM to be ready:

```javascript
// Method 1: Full syntax
$(document).ready(function() {
    // Your code here
});

// Method 2: Shorthand
$(function() {
    // Your code here
});

// Method 3: Modern approach
$(function() {
    // Code executes when DOM is ready
});
```

**Why document ready?**
- Ensures DOM elements exist before manipulation
- Prevents errors from accessing elements before they load

---

## Selectors

jQuery uses CSS-style selectors to find elements.

### Basic Selectors

```javascript
// By ID
$('#myId')

// By class
$('.myClass')

// By tag name
$('div')

// Combined
$('div.className')
$('#id.className')

// Multiple selectors
$('div, p, .class')
```

### Advanced Selectors

```javascript
// Attribute selectors
$('[name="email"]')
$('input[type="text"]')
$('a[href^="https"]')  // Starts with
$('a[href$=".pdf"]')   // Ends with
$('a[href*="google"]') // Contains

// Pseudo-selectors
$('li:first')
$('li:last')
$('li:even')
$('li:odd')
$('li:eq(2)')      // Index 2
$('li:gt(2)')      // Greater than 2
$('li:lt(2)')      // Less than 2
$('input:checked')
$('input:disabled')
$('input:visible')
$('input:hidden')

// Form selectors
$(':input')        // All input elements
$(':text')
$(':password')
$(':radio')
$(':checkbox')
$(':submit')
$(':button')
```

### Selector Performance Tips

1. **Be specific**: `$('#id')` is faster than `$('.class')`
2. **Use context**: `$('.class', '#container')` limits search scope
3. **Cache selectors**: `var $element = $('#id')` (reuse the variable)

---

## DOM Manipulation

### Getting and Setting Content

```javascript
// Get HTML
var html = $('#element').html();

// Set HTML
$('#element').html('<p>New content</p>');

// Get text
var text = $('#element').text();

// Set text
$('#element').text('Plain text');

// Get value (for inputs)
var value = $('#input').val();

// Set value
$('#input').val('New value');
```

### Adding Content

```javascript
// Append (add at end)
$('#parent').append('<div>Content</div>');

// Prepend (add at beginning)
$('#parent').prepend('<div>Content</div>');

// After (add after element)
$('#element').after('<div>Content</div>');

// Before (add before element)
$('#element').before('<div>Content</div>');

// Wrap
$('#element').wrap('<div class="wrapper"></div>');

// Wrap all
$('p').wrapAll('<div class="wrapper"></div>');

// Wrap inner
$('#element').wrapInner('<strong></strong>');
```

### Removing Content

```javascript
// Remove element and everything inside
$('#element').remove();

// Remove only children
$('#element').empty();

// Remove but keep data/events
$('#element').detach();

// Remove specific child
$('#parent').children().first().remove();
```

### Working with Attributes

```javascript
// Get attribute
var href = $('a').attr('href');

// Set attribute
$('a').attr('href', 'https://example.com');

// Set multiple attributes
$('img').attr({
    src: 'image.jpg',
    alt: 'Description'
});

// Remove attribute
$('input').removeAttr('disabled');

// Data attributes
$('#element').data('key', 'value');
var value = $('#element').data('key');
```

### Working with Classes

```javascript
// Add class
$('#element').addClass('active');

// Remove class
$('#element').removeClass('active');

// Toggle class
$('#element').toggleClass('active');

// Check if has class
if ($('#element').hasClass('active')) {
    // Do something
}

// Replace classes
$('#element').attr('class', 'new-class');
```

### Working with CSS

```javascript
// Get CSS property
var width = $('#element').css('width');

// Set CSS property
$('#element').css('color', 'red');

// Set multiple properties
$('#element').css({
    'color': 'red',
    'background-color': 'blue',
    'font-size': '16px'
});

// Get/set computed style
var display = $('#element').css('display');
```

### Working with Dimensions

```javascript
// Width and height
var width = $('#element').width();
var height = $('#element').height();

// Set dimensions
$('#element').width(200);
$('#element').height(100);

// Inner dimensions (includes padding)
var innerWidth = $('#element').innerWidth();
var innerHeight = $('#element').innerHeight();

// Outer dimensions (includes padding and border)
var outerWidth = $('#element').outerWidth();
var outerHeight = $('#element').outerHeight();

// Outer dimensions (includes margin)
var outerWidth = $('#element').outerWidth(true);
```

---

## Events

### Basic Event Handling

```javascript
// Click event
$('#button').click(function() {
    alert('Clicked!');
});

// Alternative syntax
$('#button').on('click', function() {
    alert('Clicked!');
});

// Multiple events
$('#element').on('click mouseenter', function() {
    // Handle both events
});

// Different handlers for different events
$('#element').on({
    click: function() { /* ... */ },
    mouseenter: function() { /* ... */ },
    mouseleave: function() { /* ... */ }
});
```

### Common Events

```javascript
$('#element').click(function() { /* ... */ });
$('#element').dblclick(function() { /* ... */ });
$('#element').mouseenter(function() { /* ... */ });
$('#element').mouseleave(function() { /* ... */ });
$('#element').hover(function() { /* ... */ }, function() { /* ... */ });
$('#element').focus(function() { /* ... */ });
$('#element').blur(function() { /* ... */ });
$('#element').change(function() { /* ... */ });
$('#element').submit(function() { /* ... */ });
$('#element').keydown(function() { /* ... */ });
$('#element').keyup(function() { /* ... */ });
```

### Event Object

```javascript
$('#element').click(function(event) {
    event.preventDefault();    // Prevent default action
    event.stopPropagation();   // Stop event bubbling
    
    // Event properties
    console.log(event.type);      // Event type (e.g., 'click')
    console.log(event.target);    // Element that triggered event
    console.log(event.currentTarget); // Element handler is attached to
    console.log(event.which);     // Mouse button or key code
    console.log(event.pageX);     // Mouse X position
    console.log(event.pageY);     // Mouse Y position
});
```

### Event Delegation

**Important for dynamic content!**

```javascript
// Bad: Won't work for dynamically added elements
$('.dynamic-button').click(function() {
    // This won't work for buttons added later
});

// Good: Event delegation
$(document).on('click', '.dynamic-button', function() {
    // This works for all buttons, including ones added later
});

// Better: Delegate to closest static parent
$('#container').on('click', '.dynamic-button', function() {
    // More efficient than document
});
```

### Removing Event Handlers

```javascript
// Remove all handlers
$('#element').off();

// Remove specific event
$('#element').off('click');

// Remove specific handler
$('#element').off('click', handlerFunction);

// Remove delegated event
$(document).off('click', '.button');
```

### One-Time Events

```javascript
// Handler runs only once
$('#element').one('click', function() {
    alert('This will only show once!');
});
```

### Triggering Events

```javascript
// Trigger click event
$('#button').trigger('click');

// Shorthand
$('#button').click();

// Trigger with data
$('#button').trigger('click', ['data1', 'data2']);

// Custom events
$('#element').on('customEvent', function(e, data) {
    console.log(data);
});

$('#element').trigger('customEvent', ['custom data']);
```

---

## AJAX

### GET Request

```javascript
// Simple GET
$.get('url', function(data) {
    // Handle response
});

// GET with data
$.get('url', {param1: 'value1', param2: 'value2'}, function(data) {
    // Handle response
});

// GET with data type
$.get('url', function(data) {
    // Handle response
}, 'json');
```

### POST Request

```javascript
// Simple POST
$.post('url', {name: 'John', age: 30}, function(response) {
    // Handle response
});

// POST with data type
$.post('url', data, function(response) {
    // Handle response
}, 'json');
```

### Full AJAX Method

```javascript
$.ajax({
    url: 'api/endpoint',
    method: 'GET',  // or 'POST', 'PUT', 'DELETE'
    data: {
        key1: 'value1',
        key2: 'value2'
    },
    dataType: 'json',  // 'json', 'xml', 'html', 'text'
    contentType: 'application/json',
    success: function(data) {
        // Handle success
    },
    error: function(xhr, status, error) {
        // Handle error
        console.log('Error:', error);
        console.log('Status:', status);
        console.log('Response:', xhr.responseText);
    },
    complete: function(xhr, status) {
        // Always runs (success or error)
    }
});
```

### Promise-Based AJAX

```javascript
$.ajax({
    url: 'api/endpoint',
    method: 'GET'
})
.done(function(data) {
    // Success
})
.fail(function(xhr) {
    // Error
})
.always(function() {
    // Always runs
});
```

### Loading JSON

```javascript
$.getJSON('data.json', function(data) {
    // data is already parsed JSON
    console.log(data);
});
```

### AJAX Events

```javascript
// Global AJAX events
$(document).ajaxStart(function() {
    $('#loading').show();
});

$(document).ajaxStop(function() {
    $('#loading').hide();
});

$(document).ajaxError(function(event, xhr, settings, error) {
    console.log('AJAX Error:', error);
});
```

---

## Effects and Animations

### Basic Effects

```javascript
// Show/Hide
$('#element').show();
$('#element').hide();
$('#element').toggle();

// With duration
$('#element').show(500);  // 500ms
$('#element').hide('fast');  // 'fast', 'slow', or milliseconds
$('#element').toggle(300);
```

### Fade Effects

```javascript
// Fade in/out
$('#element').fadeIn();
$('#element').fadeOut();
$('#element').fadeToggle();

// With duration
$('#element').fadeIn(500);
$('#element').fadeOut('slow');
$('#element').fadeToggle(300);

// Fade to specific opacity
$('#element').fadeTo(500, 0.5);  // Fade to 50% opacity
```

### Slide Effects

```javascript
// Slide up/down
$('#element').slideUp();
$('#element').slideDown();
$('#element').slideToggle();

// With duration
$('#element').slideUp(500);
$('#element').slideDown('fast');
$('#element').slideToggle(300);
```

### Custom Animation

```javascript
// Basic animation
$('#element').animate({
    width: '200px',
    height: '200px',
    opacity: 0.5
}, 500);

// Animation with callback
$('#element').animate({
    left: '+=50',
    top: '+=50'
}, 500, function() {
    alert('Animation complete!');
});

// Multiple animations in queue
$('#element')
    .animate({width: '200px'}, 500)
    .animate({height: '200px'}, 500)
    .animate({opacity: 0.5}, 500);

// Animation options
$('#element').animate({
    width: '200px'
}, {
    duration: 500,
    easing: 'swing',  // or 'linear'
    complete: function() {
        // Callback
    },
    step: function(now, fx) {
        // Called on each step
    }
});
```

### Animation Control

```javascript
// Stop animation
$('#element').stop();

// Stop and clear queue
$('#element').stop(true);

// Stop and jump to end
$('#element').stop(true, true);

// Clear animation queue
$('#element').clearQueue();

// Delay
$('#element').delay(1000).fadeIn();
```

---

## DOM Traversal

### Filtering

```javascript
// First/last
$('li').first();
$('li').last();

// By index
$('li').eq(2);  // Index 2 (third element)

// Filter
$('li').filter('.active');
$('li').filter(function(index) {
    return index % 2 === 0;  // Even indices
});

// Not
$('li').not('.inactive');

// Slice
$('li').slice(1, 3);  // Elements 1 and 2
```

### Traversing Up

```javascript
// Parent
$('#element').parent();

// All ancestors
$('#element').parents();

// Specific ancestor
$('#element').parents('.container');

// Closest ancestor matching selector
$('#element').closest('.container');

// Parents until
$('#element').parentsUntil('.container');
```

### Traversing Down

```javascript
// Direct children
$('#parent').children();

// Children matching selector
$('#parent').children('.active');

// Find descendants
$('#parent').find('.child');

// Find closest descendant
$('#parent').find('.child').first();
```

### Traversing Sideways

```javascript
// All siblings
$('#element').siblings();

// Siblings matching selector
$('#element').siblings('.active');

// Next sibling
$('#element').next();

// Next siblings
$('#element').nextAll();

// Next until
$('#element').nextUntil('.stop');

// Previous sibling
$('#element').prev();

// Previous siblings
$('#element').prevAll();

// Previous until
$('#element').prevUntil('.stop');
```

---

## Utilities

### Array/Object Operations

```javascript
// Each (iterate over jQuery object)
$('li').each(function(index, element) {
    console.log(index, $(element).text());
});

// Map
var texts = $('li').map(function() {
    return $(this).text();
}).get();

// jQuery.each (iterate over array/object)
$.each(['a', 'b', 'c'], function(index, value) {
    console.log(index, value);
});

$.each({name: 'John', age: 30}, function(key, value) {
    console.log(key, value);
});
```

### Type Checking

```javascript
$.isArray([1, 2, 3]);        // true
$.isFunction(function() {}); // true
$.isNumeric('123');          // true
$.isEmptyObject({});          // true
$.isPlainObject({});         // true
```

### String/Array Utilities

```javascript
// Trim
$.trim('  hello  ');  // 'hello'

// Extend (merge objects)
var obj = $.extend({}, obj1, obj2);

// Deep extend
var obj = $.extend(true, {}, obj1, obj2);

// Make array
var arr = $.makeArray(nodeList);

// In array
$.inArray(value, array);  // Returns index or -1

// Unique
var unique = $.unique(array);
```

### Data Storage

```javascript
// Store data on element
$('#element').data('key', 'value');
var value = $('#element').data('key');

// Store multiple
$('#element').data({
    key1: 'value1',
    key2: 'value2'
});

// Remove data
$('#element').removeData('key');
$('#element').removeData();  // Remove all
```

---

## Performance Tips

### 1. Cache Selectors

```javascript
// Bad: Queries DOM multiple times
$('#element').addClass('active');
$('#element').css('color', 'red');
$('#element').text('Hello');

// Good: Cache the selection
var $element = $('#element');
$element.addClass('active');
$element.css('color', 'red');
$element.text('Hello');
```

### 2. Use Specific Selectors

```javascript
// Bad: Searches entire document
$('.class');

// Good: Limit scope
$('#container .class');
$('.class', '#container');
```

### 3. Use ID Selectors When Possible

```javascript
// ID selectors are fastest
$('#id')  // Fastest
$('.class')  // Slower
$('tag')  // Slower
```

### 4. Chain Operations

```javascript
// Bad: Multiple queries
$('#element').addClass('active');
$('#element').css('color', 'red');
$('#element').text('Hello');

// Good: Chain operations
$('#element')
    .addClass('active')
    .css('color', 'red')
    .text('Hello');
```

### 5. Use Event Delegation

```javascript
// Bad: Attaches handler to each element
$('.button').click(function() { /* ... */ });

// Good: Single handler for all
$(document).on('click', '.button', function() { /* ... */ });
```

### 6. Detach Elements for Heavy Manipulation

```javascript
// For heavy DOM manipulation
var $element = $('#element').detach();
// ... make many changes to $element
$('#parent').append($element);
```

---

## jQuery vs Vanilla JavaScript

### Common Comparisons

**Selecting Elements:**

```javascript
// jQuery
$('#element')
$('.class')

// Vanilla JS
document.getElementById('element')
document.querySelector('#element')
document.querySelectorAll('.class')
```

**Event Handling:**

```javascript
// jQuery
$('#element').click(function() { /* ... */ });
$(document).on('click', '.button', function() { /* ... */ });

// Vanilla JS
document.getElementById('element').addEventListener('click', function() { /* ... */ });
document.addEventListener('click', function(e) {
    if (e.target.matches('.button')) {
        /* ... */
    }
});
```

**DOM Manipulation:**

```javascript
// jQuery
$('#element').append('<div>Content</div>');
$('#element').html('<div>Content</div>');
$('#element').text('Hello');

// Vanilla JS
document.getElementById('element').appendChild(document.createElement('div'));
document.getElementById('element').innerHTML = '<div>Content</div>';
document.getElementById('element').textContent = 'Hello';
```

**AJAX:**

```javascript
// jQuery
$.get('url', function(data) { /* ... */ });

// Vanilla JS (Fetch API)
fetch('url')
    .then(response => response.json())
    .then(data => { /* ... */ });
```

---

## Interview Preparation Checklist

- [ ] Understand jQuery selectors and when to use each
- [ ] Know DOM manipulation methods (append, prepend, remove, etc.)
- [ ] Understand event handling and delegation
- [ ] Know AJAX methods and how to handle errors
- [ ] Understand animation and effects
- [ ] Know DOM traversal methods
- [ ] Understand performance optimization techniques
- [ ] Be able to explain jQuery vs vanilla JavaScript trade-offs
- [ ] Practice writing jQuery code from scratch
- [ ] Review common interview questions

---

Good luck with your interview! 🚀


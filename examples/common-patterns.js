/**
 * Common jQuery Patterns for Interview Preparation
 * These are practical examples you might encounter in interviews
 */

// ============================================
// 1. Document Ready
// ============================================
$(document).ready(function() {
    // Your code here
});

// Shorthand
$(function() {
    // Your code here
});

// ============================================
// 2. Caching Selectors
// ============================================
var $button = $('#myButton');
var $container = $('.container');
var $input = $('input[name="email"]');

// Use cached selectors
$button.click(function() {
    $container.toggle();
});

// ============================================
// 3. Event Delegation
// ============================================
// For dynamically added elements
$(document).on('click', '.dynamic-button', function() {
    alert('Button clicked: ' + $(this).text());
});

// Better: delegate to closest static parent
$('#container').on('click', '.dynamic-button', function() {
    // Handle click
});

// ============================================
// 4. Form Handling
// ============================================
$('#myForm').submit(function(e) {
    e.preventDefault();
    
    var formData = {
        name: $('input[name="name"]').val(),
        email: $('input[name="email"]').val()
    };
    
    $.post('/api/submit', formData, function(response) {
        if (response.success) {
            $('#message').text('Success!').addClass('success');
        } else {
            $('#message').text('Error!').addClass('error');
        }
    });
});

// ============================================
// 5. Toggle Functionality
// ============================================
$('#toggleButton').click(function() {
    $('#content').slideToggle();
    $(this).text(function(i, text) {
        return text === 'Show' ? 'Hide' : 'Show';
    });
});

// ============================================
// 6. Dynamic List Management
// ============================================
// Add item
$('#addItem').click(function() {
    var itemText = $('#itemInput').val();
    if (itemText) {
        $('#list').append('<li>' + itemText + '</li>');
        $('#itemInput').val('');
    }
});

// Remove item (event delegation)
$(document).on('click', '.remove-item', function() {
    $(this).closest('li').fadeOut(300, function() {
        $(this).remove();
    });
});

// ============================================
// 7. AJAX with Loading Indicator
// ============================================
function loadData() {
    $('#loading').show();
    
    $.ajax({
        url: '/api/data',
        method: 'GET',
        dataType: 'json'
    })
    .done(function(data) {
        $('#result').html(data.content);
    })
    .fail(function() {
        $('#result').html('<p class="error">Error loading data</p>');
    })
    .always(function() {
        $('#loading').hide();
    });
}

// ============================================
// 8. Input Validation
// ============================================
$('#emailInput').on('blur', function() {
    var email = $(this).val();
    var $message = $('#emailMessage');
    
    if (!email) {
        $message.text('Email is required').addClass('error');
        return;
    }
    
    if (email.indexOf('@') === -1) {
        $message.text('Invalid email format').addClass('error');
        return;
    }
    
    $message.text('Valid email').removeClass('error').addClass('success');
});

// ============================================
// 9. Tab Functionality
// ============================================
$('.tab-button').click(function() {
    var tabId = $(this).data('tab');
    
    // Remove active class from all
    $('.tab-button').removeClass('active');
    $('.tab-content').removeClass('active');
    
    // Add active class to clicked
    $(this).addClass('active');
    $('#' + tabId).addClass('active');
});

// ============================================
// 10. Modal/Dialog
// ============================================
// Open modal
$('#openModal').click(function() {
    $('#modal').fadeIn();
});

// Close modal
$('#closeModal').click(function() {
    $('#modal').fadeOut();
});

// Close on outside click
$('#modal').click(function(e) {
    if ($(e.target).is('#modal')) {
        $(this).fadeOut();
    }
});

// ============================================
// 11. Smooth Scroll
// ============================================
$('a[href^="#"]').click(function(e) {
    e.preventDefault();
    var target = $(this.getAttribute('href'));
    
    if (target.length) {
        $('html, body').animate({
            scrollTop: target.offset().top
        }, 500);
    }
});

// ============================================
// 12. Checkbox Select All
// ============================================
$('#selectAll').change(function() {
    $('.item-checkbox').prop('checked', $(this).prop('checked'));
});

// ============================================
// 13. Character Counter
// ============================================
$('#textInput').on('input', function() {
    var length = $(this).val().length;
    var maxLength = 100;
    $('#charCount').text(length + '/' + maxLength);
    
    if (length > maxLength) {
        $('#charCount').addClass('error');
    } else {
        $('#charCount').removeClass('error');
    }
});

// ============================================
// 14. Search/Filter
// ============================================
$('#searchInput').on('input', function() {
    var searchTerm = $(this).val().toLowerCase();
    
    $('.item').each(function() {
        var text = $(this).text().toLowerCase();
        if (text.indexOf(searchTerm) !== -1) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
});

// ============================================
// 15. Accordion
// ============================================
$('.accordion-header').click(function() {
    var $content = $(this).next('.accordion-content');
    var $allContent = $('.accordion-content');
    
    // Close all except clicked
    $allContent.not($content).slideUp();
    $('.accordion-header').not($(this)).removeClass('active');
    
    // Toggle clicked
    $content.slideToggle();
    $(this).toggleClass('active');
});

// ============================================
// 16. Data Attributes
// ============================================
// Set data
$('#element').data('key', 'value');
$('#element').data({
    key1: 'value1',
    key2: 'value2'
});

// Get data
var value = $('#element').data('key');

// ============================================
// 17. Conditional DOM Manipulation
// ============================================
if ($('#element').length) {
    // Element exists
    $('#element').addClass('exists');
} else {
    // Element doesn't exist
    $('body').append('<div id="element">New element</div>');
}

// ============================================
// 18. Chaining
// ============================================
$('#element')
    .addClass('active')
    .css('color', 'red')
    .text('Hello')
    .fadeIn(500)
    .delay(1000)
    .fadeOut(500);

// ============================================
// 19. Multiple Event Handlers
// ============================================
$('#element').on({
    click: function() {
        console.log('Clicked');
    },
    mouseenter: function() {
        $(this).addClass('hover');
    },
    mouseleave: function() {
        $(this).removeClass('hover');
    }
});

// ============================================
// 20. Debounce Function (for search)
// ============================================
function debounce(func, wait) {
    var timeout;
    return function() {
        var context = this;
        var args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(function() {
            func.apply(context, args);
        }, wait);
    };
}

// Usage
$('#searchInput').on('input', debounce(function() {
    // Search logic here
    console.log('Searching for:', $(this).val());
}, 300));

// ============================================
// 21. Check if Element Exists
// ============================================
if ($('#element').length > 0) {
    // Element exists
}

// Shorthand
if ($('#element').length) {
    // Element exists
}

// ============================================
// 22. Get All Selected Checkboxes
// ============================================
$('#getSelected').click(function() {
    var selected = [];
    $('.checkbox:checked').each(function() {
        selected.push($(this).val());
    });
    console.log('Selected:', selected);
});

// ============================================
// 23. Clone Element
// ============================================
$('#cloneButton').click(function() {
    var $clone = $('#original').clone();
    $clone.removeAttr('id').addClass('cloned');
    $('#container').append($clone);
});

// ============================================
// 24. Get Form Data as Object
// ============================================
function getFormData($form) {
    var formData = {};
    $form.find('input, select, textarea').each(function() {
        var $field = $(this);
        var name = $field.attr('name');
        var value = $field.val();
        
        if (name) {
            formData[name] = value;
        }
    });
    return formData;
}

// Usage
$('#myForm').submit(function(e) {
    e.preventDefault();
    var data = getFormData($(this));
    console.log(data);
});

// ============================================
// 25. Prevent Multiple Clicks
// ============================================
$('#submitButton').click(function() {
    var $button = $(this);
    
    if ($button.data('submitting')) {
        return false;
    }
    
    $button.data('submitting', true).prop('disabled', true);
    
    // Your async operation
    $.post('/api/submit', function() {
        $button.data('submitting', false).prop('disabled', false);
    });
});


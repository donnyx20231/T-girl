$(document).ready(function(){
    $('#menu').click(function(){
        $(this).toggleClass('fa-times');
        $('header').toggleClass('toggle');
    });

    $(window).on('scroll load',function(){
        $('#menu').removeClass('fa-times');
        $('header').removeClass('toggle');
    });

    $('a[href*="#"]').on('click',function(e){
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $($(this).attr('href')).offset().top,
        },
        500,
        'linear'
        );
    });

    // EmailJS Initialization
    (function(){
        emailjs.init("HxMZKu27lWt-DrelW"); // Replace with your EmailJS Public Key
    })();

    // Contact Form Submission
    $('#contact-form').on('submit', function(event) {
        event.preventDefault();
        emailjs.sendForm('service_yclrvwk', 'template_qxnvuue', this)
            .then(function() {
                alert('Message sent successfully!');
                $('#contact-form')[0].reset(); // Reset form after successful submission
            }, function(error) {
                alert('Failed to send message: ' + JSON.stringify(error));
            });
    });
});
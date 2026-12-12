$(document).ready(function () {
    // 1. Sticky Navbar Shadow & Active Link Highlight on Scroll
    $(window).on('scroll', function () {
        let scrollTop = $(this).scrollTop();
        if (scrollTop > 20) {
            $('#topNavbar').addClass('scrolled');
        } else {
            $('#topNavbar').removeClass('scrolled');
        }

        let checkPos = scrollTop + 110;
        $('#elmuseNavMenu .nav-link').each(function () {
            let link = $(this);
            let target = $(link.attr('href'));
            if (target.length) {
                if (target.offset().top <= checkPos && (target.offset().top + target.outerHeight()) > checkPos) {
                    $('#elmuseNavMenu .nav-link').removeClass('active');
                    link.addClass('active');
                }
            }
        });
    });

    // 2. Smooth Scrolling for Anchor Links & Auto-Collapse Mobile Menu
    $('a[href^="#"]').on('click', function (e) {
        let target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();

            let offcanvasEl = document.getElementById('elmuseNavMenu');
            if (offcanvasEl && offcanvasEl.classList.contains('show')) {
                let offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasEl) || bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
                offcanvasInstance.hide();
            }

            $('html, body').stop().animate({
                scrollTop: target.offset().top - 68
            }, 550);
        }
    });

    // 3. Talent Roster Category Filter (jQuery)
    $('.talent-filter-pill').on('click', function () {
        $('.talent-filter-pill').removeClass('active');
        $(this).addClass('active');

        let category = $(this).data('filter');
        if (category === 'all') {
            $('.talent-card-col').fadeIn(300);
        } else {
            $('.talent-card-col').hide();
            $('.talent-card-col[data-category="' + category + '"]').fadeIn(300);
        }
    });

    // 4. Talent Profile Modal & Auto-Fill Booking Form
    let pickedTalent = '';
    $('.btn-view-talent').on('click', function () {
        pickedTalent = $(this).data('name');
        $('#tModalName').text(pickedTalent);
        $('#tModalRole').text($(this).data('role'));
        $('#tModalSpecs').text($(this).data('specs'));
        $('#tModalExp').text($(this).data('exp'));
        $('#tModalImg').attr('src', $(this).data('img'));

        let modal = new bootstrap.Modal(document.getElementById('talentDetailModal'));
        modal.show();
    });

    $('#btnBookFromModal').on('click', function () {
        if (pickedTalent) {
            $('#bookingNotes').val('Halo Elmuse Management, saya ingin booking talenta atas nama: ' + pickedTalent + '. ');
            setTimeout(function () {
                $('#picName').focus();
            }, 600);
        }
    });

    // 5. Moments of Excellence Lightbox Modal
    let pickedMoment = '';
    $('.moment-photo-card').on('click', function () {
        pickedMoment = $(this).data('title');
        $('#mModalTitle').text(pickedMoment);
        $('#mModalBrand').text($(this).data('brand'));
        $('#mModalDesc').text($(this).data('desc'));
        $('#mModalImg').attr('src', $(this).data('img'));

        let modal = new bootstrap.Modal(document.getElementById('momentDetailModal'));
        modal.show();
    });

    $('#btnInquireMoment').on('click', function () {
        if (pickedMoment) {
            $('#bookingNotes').val('Halo Elmuse Management, kami tertarik dengan konsep event activation serupa: ' + pickedMoment + '. ');
            setTimeout(function () {
                $('#picName').focus();
            }, 600);
        }
    });

    // 6. Direct WhatsApp Submission to CP Meyy (+62 852 2018 4478)
    $('#elmuseBookingForm').on('submit', function (e) {
        e.preventDefault();

        let pic = $('#picName').val().trim();
        let brand = $('#brandName').val().trim();
        let service = $('#serviceCategory').val();
        let schedule = $('#eventSchedule').val().trim();
        let notes = $('#bookingNotes').val().trim();

        let waPhone = '6285220184478';
        let text = `Halo Kak Meyy (*Elmuse Management*),\n\n` +
                   `Saya ingin mengajukan booking talenta dengan detail:\n` +
                   `• *Nama PIC:* ${pic}\n` +
                   `• *Brand/Perusahaan:* ${brand}\n` +
                   `• *Layanan:* ${service}\n` +
                   `• *Tanggal & Kota:* ${schedule}\n` +
                   `• *Detail Kebutuhan:* ${notes}\n\n` +
                   `Mohon info ketersediaan & rate card-nya. Terima kasih.`;

        window.open(`https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`, '_blank');
    });
});

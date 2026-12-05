const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu")});
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}));
document.querySelectorAll("[data-property]").forEach(link=>link.addEventListener("click",()=>{const field=document.querySelector('select[name="property"]');if(field)field.value=link.dataset.property}));
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
const form=document.querySelector("#enquiry-form");
form?.addEventListener("submit",event=>{event.preventDefault();if(!form.reportValidity())return;const status=form.querySelector(".form-status");status.textContent="Thank you. Your enquiry details are ready. The form still needs to be connected to Northern Estates' chosen lead destination to receive submissions.";form.reset()});
const revealItems=document.querySelectorAll(".property-card,.manifesto-copy,.contact-left,.enquiry-form");
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item))}
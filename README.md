SopiSiivo

A shift-management dashboard for a small cleaning company. It shows who is cleaning where and when. When a cleaner calls in sick, it finds a suitable replacement and explains why the other workers can't take the shift.

Live demo: https://naadiyasaikia.github.io/SopiSiivo/
Demo login: username - admin / password - admin

The problem

When a cleaner is absent, the manager has to find someone else for the shift quickly. A replacement has to:

be working on that day and at those hours
have the skills the job needs (for example, deep cleaning)
not already be booked at the same time
not be absent themselves

If several people qualify, the best choice is the one whose skills fit best. A customer is usually also happier to see someone who has cleaned there before.

SopiSiivo handles this in three steps: report absence → find replacement → assign.

How to run

No build step and no dependencies. It's plain HTML, CSS and JavaScript.

Clone or download the repository.
Open index.html in a browser.
Log in with admin / admin.

Or use the live demo link above.

Features
Calendar with Day, Week, Month and Year views, plus previous/next navigation. In the Year view, clicking a day opens it in the Day view.
Report absence on any shift. All of that worker's shifts on that day are marked Needs cover (red).
Find replacement opens a dialog with two lists:
Suitable replacements, ranked, with an "Assign" button
Ruled out, showing the reason for each worker
Assign moves the shift to the new cleaner and marks it Covered (blue), with a note saying who they're covering for.
Filters: "Needs cover only" shows only the shifts that still need someone. Clicking a worker's avatar shows only their shifts. Click it again to clear.
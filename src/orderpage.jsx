import React from "react";

export default function InovaHubPrivacyPolicy() {

const sections = [
"Information We Collect",
"How We Use Information",
"Community Safety",
"Chats & Messaging",
"Internship & Job Listings",
"Security Measures",
"User Rights",
"Account Deletion",
"Children Safety",
"Contact"
]

return (

<div className="bg-[#f8fcff] min-h-screen text-slate-900">

{/* HERO */}

<section className="
relative
overflow-hidden
px-6
md:px-16
py-24
border-b">

<div className="
absolute
top-0
left-0
w-[500px]
h-[500px]
bg-cyan-200/30
blur-[150px]
rounded-full"/>

<div className="relative max-w-6xl mx-auto">

<div className="
inline-flex
bg-white
shadow-lg
rounded-full
px-5 py-2
mb-8">

🔒 Privacy • Security • Trust

</div>

<h1 className="
text-5xl
md:text-7xl
font-black
leading-tight">

Privacy Policy

<span className="
block
text-blue-600">

InovaHub

</span>

</h1>

<p className="
mt-8
text-gray-600
max-w-3xl
text-lg">

Your privacy and safety are important.
This policy explains how InovaHub collects,
uses, stores and protects information across
communities, internships, chats and platform services.

</p>

<p className="mt-6 text-sm text-gray-500">
Last updated: May 2026
</p>

</div>

</section>



{/* QUICK NAV */}

<section className="
max-w-6xl
mx-auto
px-6
py-10">

<div className="
flex
flex-wrap
gap-4">

{sections.map(item=>(

<div
key={item}
className="
bg-white
shadow-md
rounded-full
px-5 py-3
text-sm">

{item}

</div>

))}

</div>

</section>




{/* POLICY */}

<section className="
max-w-5xl
mx-auto
px-6
pb-32
space-y-16">

{/* 1 */}

<div>

<h2 className="text-3xl font-bold">
1. Information We Collect
</h2>

<ul className="
mt-5
space-y-3
text-gray-600
list-disc
ml-6">

<li>Name, email address and account details</li>

<li>Profile information uploaded by users</li>

<li>Community participation data</li>

<li>Internship applications and resume uploads</li>

<li>Messages, reactions and interactions</li>

<li>Device information, browser and analytics data</li>

<li>Location information (if permission granted)</li>

</ul>

</div>



{/* 2 */}

<div>

<h2 className="text-3xl font-bold">
2. How Information Is Used
</h2>

<p className="mt-5 text-gray-600">

We use collected information to:

</p>

<ul className="
mt-5
list-disc
ml-6
space-y-3
text-gray-600">

<li>Provide communities and networking tools</li>
<li>Recommend internships and opportunities</li>
<li>Improve user safety</li>
<li>Detect spam and abuse</li>
<li>Improve app performance</li>
<li>Send account notifications</li>

</ul>

</div>




{/* SAFETY */}

<div>

<h2 className="text-3xl font-bold">
3. Community & User Safety
</h2>

<p className="
mt-5
text-gray-600">

To keep InovaHub safe:

</p>

<div className="
grid
md:grid-cols-2
gap-6
mt-8">

{[
"Report harmful behaviour",
"Community moderation",
"Spam detection systems",
"Content review processes",
"Account suspension for violations",
"Protection against harassment",
"Restricted harmful content",
"Fraud prevention"

].map(i=>(

<div
key={i}
className="
bg-white
shadow-lg
rounded-3xl
p-6">

✅ {i}

</div>

))}

</div>

</div>





{/* CHATS */}

<div>

<h2 className="text-3xl font-bold">
4. Chats & Messaging Privacy
</h2>

<p className="
mt-5
text-gray-600">

Private chats, group chats and communities
may be processed for spam prevention,
abuse detection and platform security.

Users should avoid sharing passwords,
bank information or sensitive personal data.

</p>

</div>




{/* INTERNSHIPS */}

<div>

<h2 className="text-3xl font-bold">
5. Internship & Job Applications
</h2>

<p className="mt-5 text-gray-600">

When applying to internships:

</p>

<ul className="
list-disc
ml-6
mt-5
space-y-3
text-gray-600">

<li>Resumes may be shared with hiring companies</li>

<li>Users control submitted information</li>

<li>Third-party recruiters may have independent policies</li>

</ul>

</div>




{/* SECURITY */}

<div>

<h2 className="text-3xl font-bold">
6. Security Measures
</h2>

<div className="
grid
md:grid-cols-2
gap-6
mt-8">

{[
"Encrypted connections (HTTPS)",
"Access controls",
"Fraud monitoring",
"Secure authentication",
"Suspicious login detection",
"Regular security reviews"

].map(i=>(

<div
key={i}
className="
bg-blue-50
rounded-3xl
p-6">

🔒 {i}

</div>

))}

</div>

</div>





{/* CHILD SAFETY */}

<div>

<h2 className="text-3xl font-bold">
7. Child Safety
</h2>

<p className="
mt-5
text-gray-600">

Users below the minimum legal age in their region
should use the platform only with appropriate permissions.

Harmful exploitation, grooming or unsafe behaviour
results in account removal and reporting when required.

</p>

</div>





{/* RIGHTS */}

<div>

<h2 className="text-3xl font-bold">
8. User Rights
</h2>

<ul className="
list-disc
ml-6
space-y-3
mt-5
text-gray-600">

<li>Request account deletion</li>
<li>Request data access</li>
<li>Update profile information</li>
<li>Manage notification preferences</li>

</ul>

</div>





{/* DELETE */}

<div>

<h2 className="text-3xl font-bold">
9. Account Deletion Requests
</h2>

<p className="mt-5 text-gray-600">

Users can request account deletion.
Some records may remain when legally required
or necessary for fraud prevention.

</p>

</div>




{/* COOKIES */}

<div>

<h2 className="text-3xl font-bold">
10. Cookies & Analytics
</h2>

<p className="
mt-5
text-gray-600">

Cookies may be used for:

</p>

<ul className="
list-disc
ml-6
mt-5
space-y-2
text-gray-600">

<li>Login sessions</li>
<li>Performance analytics</li>
<li>User preferences</li>

</ul>

</div>




{/* CONTACT */}

<div className="
bg-white
shadow-xl
rounded-[40px]
p-10">

<h2 className="text-3xl font-bold">

11. Contact

</h2>

<p className="
mt-5
text-gray-600">

Questions about privacy,
security or account issues:

</p>

<div className="mt-8 space-y-2">

<p>Email: support@inovahub.app</p>

<p>Website: www.inovahub.app</p>

</div>

</div>

</section>




{/* FOOTER */}

<footer className="
border-t
py-10
text-center
text-gray-500">

© 2026 InovaHub • Privacy • Safety • Communities

</footer>

</div>

)

}
import React,{useState} from "react";

export default function BlueTickPage(){

const [faq,setFaq]=useState(null);

const faqs=[
"Who can apply for Blue Tick?",
"How long verification takes?",
"Can subscription be cancelled?",
"Is refund available?"
]


return(

<div className="
bg-[#f8fcff]
overflow-hidden
text-slate-900">


{/* ==========================
HERO
========================== */}

<section className="
relative
min-h-screen
px-6
lg:px-20
flex
items-center">

<div className="
absolute
top-0
left-0
w-[700px]
h-[700px]
bg-cyan-200/30
blur-[180px]
rounded-full"/>



<div className="
max-w-7xl
mx-auto
grid
lg:grid-cols-2
gap-20
items-center">


<div>

<div className="
inline-flex
bg-white
shadow-xl
rounded-full
px-5 py-3">

✔ Verified Premium Membership

</div>



<h1 className="
text-6xl
md:text-8xl
font-black
leading-[0.9]
mt-10">

Get Your

<span className="
block
bg-gradient-to-r
from-blue-600
to-cyan-400
bg-clip-text
text-transparent">

Blue Tick

</span>

Stand Out

</h1>



<p className="
mt-8
text-gray-600
text-lg
max-w-xl">

Build trust, unlock premium tools,
increase profile visibility and
grow faster inside InovaHub.

</p>



<div className="
flex
gap-5
mt-12
flex-wrap">

<button className="
bg-blue-600
text-white
px-8 py-5
rounded-2xl">

Get Verified ₹199

</button>


<button className="
bg-white
shadow-xl
px-8 py-5
rounded-2xl">

See Benefits

</button>

</div>

</div>




{/* FLOATING CARD */}

<div className="
flex
justify-center">

<div className="
bg-white/70
backdrop-blur-xl
rounded-[40px]
shadow-2xl
p-12
w-[350px]
relative
hover:-translate-y-3
transition">


<div className="
w-28
h-28
rounded-full
bg-blue-600
mx-auto
flex
items-center
justify-center
text-5xl
text-white">

✔

</div>


<h2 className="
text-center
font-bold
text-4xl
mt-8">

₹199

</h2>

<p className="
text-center
text-gray-500">

per month

</p>


<ul className="
mt-10
space-y-5">

<li>✓ Verified Badge</li>
<li>✓ Higher Visibility</li>
<li>✓ Premium Communities</li>
<li>✓ Priority Support</li>
<li>✓ Creator Boost</li>

</ul>

</div>

</div>

</div>

</section>







{/* BENEFITS */}

<section className="
py-28
px-6
lg:px-20">

<h2 className="
text-center
text-6xl
font-black">

Why Get Verified?

</h2>


<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
mt-20">

{[
"Increase Profile Trust",
"Appear Higher In Search",
"Access Premium Communities",
"Priority Internship Opportunities",
"Creator Growth Boost",
"Early Access Features"

].map(i=>(

<div className="
bg-white
rounded-[35px]
shadow-xl
p-10
hover:-translate-y-3
transition">

<h3 className="
font-bold
text-xl">

✓ {i}

</h3>

<p className="
mt-4
text-gray-500">

Unlock exclusive advantages.

</p>

</div>

))}

</div>

</section>








{/* COMPARISON */}

<section className="
py-28
bg-blue-50
px-6">

<h2 className="
text-center
text-5xl
font-black">

Free vs Verified

</h2>


<div className="
overflow-auto
max-w-5xl
mx-auto
mt-16">

<table className="
w-full
bg-white
rounded-3xl
shadow-xl">

<thead>

<tr className="border-b">

<th className="p-6 text-left">
Features
</th>

<th>
Free
</th>

<th>
Blue Tick
</th>

</tr>

</thead>


<tbody>

<tr className="border-b">

<td className="p-6">
Profile Verification
</td>

<td>❌</td>

<td>✔</td>

</tr>


<tr className="border-b">

<td className="p-6">
Priority Support
</td>

<td>❌</td>

<td>✔</td>

</tr>



<tr className="border-b">

<td className="p-6">
Visibility Boost
</td>

<td>Limited</td>

<td>High</td>

</tr>



<tr>

<td className="p-6">
Premium Communities
</td>

<td>❌</td>

<td>✔</td>

</tr>

</tbody>

</table>

</div>

</section>







{/* WHO CAN APPLY */}

<section className="
py-28
px-6
lg:px-20">

<h2 className="
text-center
text-5xl
font-black">

Who Can Apply?

</h2>


<div className="
grid
md:grid-cols-4
gap-8
mt-16">

{[
"Creators",
"Students",
"Startups",
"Professionals"

].map(i=>(

<div className="
bg-white
rounded-[35px]
shadow-xl
p-10
text-center">

{i}

</div>

))}

</div>

</section>








{/* FAQ */}

<section className="
max-w-4xl
mx-auto
py-24
px-6">

<h2 className="
text-center
text-5xl
font-black">

FAQ

</h2>


<div className="
space-y-5
mt-16">

{faqs.map((q,i)=>(

<div className="
bg-white
rounded-3xl
shadow-lg">

<button
onClick={()=>setFaq(
faq===i?null:i
)}
className="
w-full
text-left
p-8">

{q}

</button>


{faq===i&&(

<div className="
px-8
pb-8
text-gray-600">

Answer goes here

</div>

)}

</div>

))}

</div>

</section>








{/* FINAL CTA */}

<section className="
py-32
px-6">

<div className="
bg-gradient-to-r
from-blue-600
to-cyan-500
rounded-[50px]
text-white
text-center
p-20">

<h2 className="
text-6xl
font-black">

Unlock Premium
Recognition

</h2>


<p className="
mt-6
text-xl">

Get verified today for only

</p>


<h3 className="
text-7xl
font-black
mt-6">

₹199

</h3>



<button className="
bg-white
text-blue-600
px-10
py-5
rounded-2xl
mt-10">

Get Blue Tick

</button>

</div>

</section>





<footer className="
border-t
py-10
text-center
text-gray-500">

© 2026 InovaHub Verified Membership

</footer>


</div>

)

}
import React from "react";

export default function CreatorCompetition() {

const categories=[
"Photography",
"Video Editing",
"AI",
"Design",
"Coding",
"Music",
"Startup Ideas",
"Content Creation"
]

const leaders=[
{name:"Aman",points:"18K",rank:"#1"},
{name:"Riya",points:"15K",rank:"#2"},
{name:"Aryan",points:"12K",rank:"#3"}
]

return(

<div className="
bg-[#f8fcff]
overflow-hidden
text-slate-900">


{/* ================= HERO ================= */}

<section className="
relative
min-h-screen
px-6
lg:px-20
flex
items-center">


<div className="
absolute
w-[700px]
h-[700px]
bg-cyan-200/30
blur-[180px]
rounded-full"/>



<div className="
grid
lg:grid-cols-2
gap-20
items-center
max-w-7xl
mx-auto">


<div>

<div className="
inline-flex
bg-white
rounded-full
shadow-lg
px-5 py-3">

🏆 28K Active Competitors

</div>


<h1 className="
text-6xl
md:text-8xl
font-black
leading-[0.9]
mt-10">

Create.

<span className="
block
text-blue-600">

Compete.

</span>

Win Rewards.

</h1>


<p className="
mt-8
text-gray-600
text-lg
max-w-xl">

Join creator competitions,
earn votes,
climb rankings
and unlock opportunities.

</p>



<div className="
flex
gap-5
flex-wrap
mt-10">

<button className="
bg-blue-600
text-white
px-8 py-5
rounded-2xl">

Join Competition

</button>


<button className="
bg-white
shadow-xl
px-8 py-5
rounded-2xl">

Explore Challenges

</button>

</div>

</div>




{/* FLOATING LEADERBOARD */}

<div className="
relative
h-[500px]">


<div className="
absolute
top-0
left-10
bg-white
rounded-[35px]
shadow-2xl
p-8
rotate-[-8deg]">

🥇 Aman
<p>18K Votes</p>

</div>


<div className="
absolute
right-10
top-32
bg-white
rounded-[35px]
shadow-2xl
p-8
rotate-[10deg]">

🥈 Riya
<p>15K Votes</p>

</div>



<div className="
absolute
bottom-10
left-[30%]
bg-blue-600
text-white
rounded-[35px]
shadow-xl
p-10">

🔥 LIVE Competition

</div>

</div>

</div>

</section>








{/* ONGOING COMPETITIONS */}

<section className="
py-28
px-6
lg:px-20">

<h2 className="
text-center
text-6xl
font-black">

Live Competitions

</h2>


<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
mt-20">

{[
"Best Portfolio",
"Startup Pitch",
"Video Creator",
"UI Design",
"Photography",
"AI Innovation"

].map(i=>(

<div className="
bg-white
rounded-[35px]
shadow-xl
p-10
hover:-translate-y-3
transition">

🔥 {i}

<p className="
text-gray-500
mt-4">

Prize Pool

</p>

<button className="
mt-6
bg-blue-600
text-white
px-5 py-3
rounded-xl">

Participate

</button>

</div>

))}

</div>

</section>








{/* HOW IT WORKS */}

<section className="
py-28
bg-blue-50
px-6">

<h2 className="
text-center
text-5xl
font-black">

How Competitions Work

</h2>


<div className="
grid
md:grid-cols-4
gap-8
mt-20
max-w-6xl
mx-auto">

{[
"Upload Entry",
"Get Votes",
"Rank Higher",
"Win Rewards"

].map((i,index)=>(

<div className="
bg-white
rounded-full
shadow-xl
aspect-square
flex
items-center
justify-center
text-center
p-8">

{index+1}. {i}

</div>

))}

</div>

</section>









{/* LEADERBOARD */}

<section className="
py-28
px-6
lg:px-20">

<h2 className="
text-center
text-6xl
font-black">

Top Creators

</h2>


<div className="
max-w-4xl
mx-auto
mt-20
space-y-6">

{leaders.map(i=>(

<div className="
bg-white
shadow-xl
rounded-[30px]
p-8
flex
justify-between
items-center">

<div>

<h3 className="font-bold">

{i.rank} {i.name}

</h3>

<p className="text-gray-500">

Creator Score

</p>

</div>


<div className="
text-blue-600
font-black
text-3xl">

{i.points}

</div>

</div>

))}

</div>

</section>








{/* CATEGORY SLIDER */}

<section className="
overflow-hidden
py-24">

<div className="
flex
gap-8
animate-[scroll_20s_linear_infinite]
w-max">

{categories.concat(categories).map(i=>(

<div className="
bg-white
rounded-full
shadow-xl
px-10 py-5">

{i}

</div>

))}

</div>

</section>








{/* REWARDS */}

<section className="
py-32
bg-gradient-to-r
from-blue-600
to-cyan-500
text-white
px-6">

<h2 className="
text-center
text-6xl
font-black">

Win Real Rewards

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-20
max-w-6xl
mx-auto">

{[
"Prizes",
"Verified Badge",
"Internship Opportunities"

].map(i=>(

<div className="
bg-white/10
backdrop-blur-xl
rounded-[35px]
p-10">

🏆 {i}

</div>

))}

</div>

</section>








{/* WINNERS */}

<section className="
py-28
px-6">

<h2 className="
text-center
text-5xl
font-black">

Previous Winners

</h2>


<div className="
grid
md:grid-cols-3
gap-8
mt-20
max-w-6xl
mx-auto">

{["Aman","Riya","Dev"].map(i=>(

<div className="
bg-white
rounded-[35px]
shadow-xl
p-10
text-center">

<div className="
w-24
h-24
rounded-full
bg-blue-100
mx-auto"/>

<h3 className="
mt-6
font-bold">

{i}

</h3>

<p className="
text-gray-500">

Won Creator Challenge

</p>

</div>

))}

</div>

</section>








{/* CTA */}

<section className="
py-32
px-6">

<div className="
bg-white
rounded-[50px]
shadow-2xl
text-center
p-20">

<h2 className="
text-6xl
font-black">

Ready To Compete?

</h2>


<p className="
mt-6
text-gray-600">

Show your talent.
Get votes.
Win opportunities.

</p>


<button className="
mt-10
bg-blue-600
text-white
px-10 py-5
rounded-2xl">

Start Competing

</button>

</div>

</section>





<style jsx>{`

@keyframes scroll{
0%{
transform:translateX(0)
}
100%{
transform:translateX(-50%)
}
}

`}</style>


</div>

)

}
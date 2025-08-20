<template>Hello world</template>
<div RequestOpedia</div>
<div class= container p-4">
<div><h1 class="text-sucess text-center">TravelOpedia</h1></div>
<hr />
<table class="table table-stripped table-light">
<thead>
<tr>
<th>Name</th>
<th>Days</th>
<th>Price</th>


</tr>
</thead>
<tbody>
<tr v-for="destination in destinationobj.destinationList" :key="destination.id">
<td>{{ destination.name }} </td>
<td>{{ destination.days }} </td>
<td>{{ destination.price }} </td>

</table>
<div v-for="destination in destinationobj.destinationList" :key="destination.id">
<p>{{ user.name }}</p>
<p>{{ user.email }}</p>
<hr />
</div>
</template>
<script setup>
import axios from "axios";
import { reactive, onMounted } from "vue";
const destinationobj = reactive({
  destinationList: [],
});

onMounted(() => {
loadDestination();
  });

  function loadDestination(){
  axios.get("https://localhost:3000/destination").then((response) => {
    console.log(response.data);
    destinationobj.destinationList = response.data;
});
</script>

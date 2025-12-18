import { defineStore } from "pinia";
import { ref } from "vue";
export const useLayoutStore = defineStore("layout", () => {
  const menuList = ref([
    {
      id: 2,
      label: "会议管理",
      icon: "Management",
      children: [
        {
          id: "2-1",
          label: "会议列表",
          path: "/meetting",
        },
        {
            id: "2-2",
            label: "参会人员列表",
            path: "/Attendees"
          }
      ],
    },
    {
        id: 3,
        label: "发票管理",
        icon: "Ticket",
        children: [
          {
            id: "3-1",
            label: "发票列表",
            path: "/Ticket",
          },
        ],
      },
  ]);
  const parents = ref({
  }); 
  const childrens =  ref({
  }); 
  const setParents = (data:any) => {
    parents.value = data;
  };
  const setChildrens = (data:any) => {
    childrens.value = data;
  };
  return {
    menuList,
    parents,
    childrens,
    setParents,
    setChildrens,
  };
},{ persist: true });

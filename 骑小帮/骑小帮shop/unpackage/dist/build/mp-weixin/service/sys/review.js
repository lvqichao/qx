"use strict";const e=require("../../utils/request.js");exports.reviewIndex=async function(r,t){return e.req("/review/index",{method:"POST",data:r||{},...t||{}})};

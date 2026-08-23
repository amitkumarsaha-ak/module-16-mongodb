db.students.insertOne({
  name: "Rahim",
  age: 22,
  department: "CSE",
  cgpa: 3.75
});



db.students.insertMany([
  {
    name: "Karim",
    age: 23,
    department: "EEE",
    cgpa: 3.40
  },
  {
    name: "Nusrat",
    age: 21,
    department: "CSE",
    cgpa: 3.85
  },
  {
    name: "Sadia",
    age: 24,
    department: "BBA",
    cgpa: 3.20
  },
  {
    name: "Tanvir",
    age: 20,
    department: "CSE",
    cgpa: 3.55
  }
]);



db.students.find();



db.students.findOne({
  name: "Rahim"
});



db.students.find(
  {},
  {
    _id: 0,
    name: 1,
    department: 1
  }
);


db.students.find();



db.students.findOne({
  name: "Rahim"
});



db.students.find(
  {},
  {
    _id: 0,
    name: 1,
    department: 1
  }
);



db.students.find({
  age: { $gt: 20 }
});



db.students.find({
  department: "CSE"
});



db.students.find({
  cgpa: { $gte: 3.50 }
});




db.students.find().sort({
  cgpa: -1
});



db.students.find().limit(3);



db.students.updateOne(
  { name: "Rahim" },
  {
    $set: {
      department: "EEE"
    }
  }
);



db.students.updateOne(
  { name: "Rahim" },
  {
    $inc: {
      cgpa: 0.10
    }
  }
);



db.students.deleteOne({
  name: "Sadia"
});



db.students.countDocuments();


db.students.distinct("department");
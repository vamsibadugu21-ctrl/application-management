const { ObjectId } = require("mongodb");
async function createApplication(db, application) {

    const result = await db
          .collection("applications")
          .insertOne(application);


          return result;
}

async function updateApplication(db, id, status) {
    const result = await db
          .collection("applications")
          .updateOne(
            { _id: new ObjectId(id)},
            { $set: { status: status }}
          );



          return result;
}

async function deleteApplication(db, id) {

    const result = await db
          .collection("applications")
          .deleteOne({
            _id: new ObjectId(id)
          });

          return result;
}

async function getApplications(db) {

    const applications = await db
          .collection("applications")
          .find()
          .toArray();

    return applications;
}

module.exports = {
    createApplication,
    getApplications,
    updateApplication,
    deleteApplication
};
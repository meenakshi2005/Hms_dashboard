import axios from "axios";

export const Doctor_Profile = async () => {
  try {
    const result = await axios.get("https://hms2-g0vj.onrender.com/api/doctors");
    return result.data;
  } catch (error) {
    console.error(error);
    return error;
  } 
};

export const All_patients = async () => {
  try {
    const result = await axios.get(
      "https://hms2-g0vj.onrender.com/api/patients"
    );       
    return result.data;
  } catch (error) {
    console.error(error);
    return error;
  }
};

export const Add_Doctor = async (data) => {
  try {
    const result = await axios.post(
      "https://hms2-g0vj.onrender.com/api/doctor",
      data
    );
    console.log("Registration successful:", result.data);
    return result.data;
  } catch (error) {
    console.error(
      "Registration failed:",
      error.response ? error.response.statusText : error.message
    );
    return error;
  }
};

export const Add_Patient = async (data) => {
  try {
    const result = await axios.post(
      "https://hms2-g0vj.onrender.com/api/patient",
      data
    );
    console.log("Registration successful:", result.data);
    return result.data;
  } catch (error) {
    console.error(
      "Registration failed:",
      error.response ? error.response.statusText : error.message
    );
    return error;
  }
};

export const States = async () => {
  try {
    const result = await axios.get("https://hms2-g0vj.onrender.com/api/states");
    return result.data;
  } catch (error) {
    console.error(error);
    return error;
  }
}; 
// export const Cities = async () => {
//   try {
//     const result = await axios.get("https://hms-qtdg.onrender.com/api/cities");
//     return result.data;
//   } catch (error) {
//     console.error(error);
//     return error;
//   }
// };
export const Cities = async (data) => {
  try {
    const result = await axios.post(
      "https://hms2-g0vj.onrender.com/api/state-cities",
      {
        stateCode: data,
      }
    );
    console.log(result.data);
    return result.data;
  } catch (error) {
    console.error(error);
    return error;
  }
};

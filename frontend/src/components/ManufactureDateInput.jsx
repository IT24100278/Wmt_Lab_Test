function ManufactureDateInput({ formData, handleChange }) {
  return (
    <>
      <label>Manufacture Date</label>
      <input
        type="date"
        name="manufactureDateInput"
        value={
          formData.manufactureDateInput ||
          (formData.manufactureDate
            ? new Date(formData.manufactureDate).toISOString().split("T")[0]
            : "")
        }
        onChange={(e) =>
          handleChange({
            target: {
              name: "manufactureDateInput",
              value: e.target.value,
            },
          })
        }
        required
      />
    </>
  );
}

export default ManufactureDateInput;

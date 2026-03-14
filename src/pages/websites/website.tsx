import { useEffect, useState } from "react";
import { CircularProgress, TablePagination } from "@mui/material";
import { FiDelete, FiPlus } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import Swal from "sweetalert2";

import { createOutcome, getAllOutcomes } from "@/helper/backend_helper";

type Outcome = {
  _id: string;
  patientIdentifier: string;
  painScore: number;
  mobilityScore: number;
};

const Outcomes = () => {
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOutcomes();
  }, []);

  const fetchOutcomes = async () => {
    try {
      setLoading(true);
      const response = await getAllOutcomes();
      setOutcomes(response.data.data);
    } catch (error) {
      toast.error("Failed to load outcomes");
    } finally {
      setLoading(false);
    }
  };

  const handleAddOutcome = async () => {
    const result = await Swal.fire({
      title: "Add Outcome",
      html: `
        <input id="patientIdentifier" class="swal2-input" placeholder="Patient Identifier"/>
        <input id="painScore" class="swal2-input" type="number" placeholder="Pain Score (1-10)"/>
        <input id="mobilityScore" class="swal2-input" type="number" placeholder="Mobility Score (1-10)"/>
      `,
      showCancelButton: true,
      confirmButtonText: "Save",
      preConfirm: async () => {
        const patientIdentifier =
          (document.getElementById("patientIdentifier") as HTMLInputElement)
            .value;

        const painScore = Number(
          (document.getElementById("painScore") as HTMLInputElement).value
        );

        const mobilityScore = Number(
          (document.getElementById("mobilityScore") as HTMLInputElement).value
        );

        if (!patientIdentifier || !painScore || !mobilityScore) {
          Swal.showValidationMessage("All fields are required");
          return;
        }

        try {
          await createOutcome({
            patientIdentifier,
            painScore,
            mobilityScore,
          },{});
        } catch (error) {
          Swal.showValidationMessage("Failed to create outcome");
        }
      },
    });

    if (result.isConfirmed) {
      toast.success("Outcome created successfully");
      fetchOutcomes();
    }
  };

  return (
    <div className="content">
      <ToastContainer />

      <h2 className="text-lg font-medium m-5">OUTCOMES LIST</h2>

      <button
        className="flex items-center gap-2 bg-black text-white p-2 rounded-lg m-5"
        onClick={handleAddOutcome}
      >
        <FiPlus /> Add Outcome
      </button>

      <div className="overflow-auto">
        <table className="table table-report">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Pain Score</th>
              <th>Mobility Score</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} className="text-center">
                  <CircularProgress size="1.5rem" />
                </td>
              </tr>
            ) : (
              outcomes
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => (
                  <tr key={item._id}>
                    <td>{item.patientIdentifier}</td>
                    <td>{item.painScore}</td>
                    <td>{item.mobilityScore}</td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      <TablePagination
        rowsPerPageOptions={[50, 100]}
        component="div"
        count={outcomes.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
      />
    </div>
  );
};

export default Outcomes;
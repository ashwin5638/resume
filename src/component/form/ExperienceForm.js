import { useResume } from "../../context/ResumeContext";


const ExperienceForm = () => {
    const [resume, setResume] = useResume()

    const addExpirence = () => {
        setResume({
            ...resume, 
            expirence : [...resume.expirence,
                {company: '', role: '', startDate: "", endDate: "", bullets: [""]}
            ]
        })
    }

      const updateField = (index, field, value) => {
    const updated = [...resume.experience];
    updated[index] = { ...updated[index], [field]: value };
    setResume({ ...resume, experience: updated });
  };
}

export default ExperienceForm
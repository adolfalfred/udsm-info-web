import React, { useState, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
} from "@heroui/react";
import Image from "next/image";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  regNo: string;
  image?: string;
  programme?: Array<{
    programme: {
      id: string;
      name: string;
      years: number;
      department: {
        name: string;
        college: {
          name: string;
        };
      };
    };
    startYear: number;
    currentStudyYear: number;
  }>;
}

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onUpdate: () => void;
}

interface Programme {
  id: string;
  name: string;
  code: string;
  years: number;
  department: {
    name: string;
    college: {
      name: string;
    };
  };
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdate,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    programmeId: "",
    startYear: "",
    currentStudyYear: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        password: "",
        programmeId: user.programme?.[0]?.programme?.id || "",
        startYear: user.programme?.[0]?.startYear?.toString() || "",
        currentStudyYear: user.programme?.[0]?.currentStudyYear?.toString() || "",
      });
      setImagePreview(user.image || "");
    }
  }, [user]);

  useEffect(() => {
    // Fetch programmes for the select dropdown
    const fetchProgrammes = async () => {
      try {
        const response = await fetch("/api/programme");
        if (response.ok) {
          const data = await response.json();
          setProgrammes(data.data || []);
        }
      } catch (error) {
        console.error("Failed to fetch programmes:", error);
      }
    };

    if (isOpen) {
      fetchProgrammes();
    }
  }, [isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError("Please select a valid image file");
        return;
      }
      
      // Validate file size (e.g., max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        setError("Image file size must be less than 5MB");
        return;
      }

      setImageFile(file);
      console.log('Selected image file:', file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setImagePreview(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
      
      // Clear any previous errors
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;

    setLoading(true);
    setError("");

    try {
      const formDataToSend = new FormData();
      
      // Add text fields
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("phone", formData.phone);
      
      if (formData.password.trim()) {
        formDataToSend.append("password", formData.password);
      }
      
      // Add image file if selected
      if (imageFile) {
        formDataToSend.append("image", imageFile);
      }
      
      if (formData.programmeId) {
        formDataToSend.append("programmeId", formData.programmeId);
      }
      if (formData.startYear) {
        formDataToSend.append("startYear", formData.startYear);
      }
      if (formData.currentStudyYear) {
        formDataToSend.append("currentStudyYear", formData.currentStudyYear);
      }

      // Debug: Log what we're sending
      console.log("Sending image file:", imageFile);
      console.log("File details:", {
        name: imageFile?.name,
        size: imageFile?.size,
        type: imageFile?.type
      });

      const response = await fetch(`/api/user/${user.id}`, {
        method: "PATCH",
        body: formDataToSend,
      });

      if (response.ok) {
        onUpdate();
        onClose();
        // Reset form
        setFormData(prev => ({ ...prev, password: "" }));
        setImageFile(null);
        setImagePreview(user.image || "");
      } else {
        const errorData = await response.text();
        console.error("Update failed:", errorData);
        setError(errorData || "Failed to update profile");
      }
    } catch (error) {
      console.error("Update error:", error);
      setError("An error occurred while updating your profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal backdrop="blur" isOpen={isOpen} onClose={onClose} size="2xl">
      <ModalContent>
        {(onClose) => (
          <form onSubmit={handleSubmit}>
            <ModalHeader className="flex flex-col gap-1">
              Edit Profile
            </ModalHeader>
            <ModalBody>
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {error}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  variant="bordered"
                />
                
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  variant="bordered"
                />
                
                <Input
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  variant="bordered"
                />
                
                <Input
                  label="Password (leave blank to keep current)"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter new password"
                  variant="bordered"
                />
                
                <Select
                  label="Programme"
                  name="programmeId"
                  selectedKeys={formData.programmeId ? [formData.programmeId] : []}
                  onChange={(e) => setFormData(prev => ({ ...prev, programmeId: e.target.value }))}
                  placeholder="Select your programme"
                  variant="bordered"
                >
                  {programmes.map((programme) => (
                    <SelectItem key={programme.id} value={programme.id}>
                      {programme.name} - {programme.department.college.name}
                    </SelectItem>
                  ))}
                </Select>
                
                <Input
                  label="Start Year"
                  name="startYear"
                  type="number"
                  value={formData.startYear}
                  onChange={handleInputChange}
                  placeholder="e.g., 2022"
                  variant="bordered"
                />
                
                <Input
                  label="Current Study Year"
                  name="currentStudyYear"
                  type="number"
                  value={formData.currentStudyYear}
                  onChange={handleInputChange}
                  placeholder="e.g., 2"
                  variant="bordered"
                />
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Image
                </label>
                {imagePreview && (
                  <div className="mb-3">
                    <Image 
                      src={imagePreview} 
                      alt="Profile preview" 
                      className="w-20 h-20 rounded-full object-cover border"
                    />
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Supported formats: JPG, PNG, GIF. Max size: 5MB
                </p>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Cancel
              </Button>
              <Button color="primary" type="submit" isLoading={loading}>
                Update Profile
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
};

export default EditProfileModal;
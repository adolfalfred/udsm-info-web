"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Avatar,
  Divider,
  Chip,
  Spinner,
} from "@heroui/react";
import { Edit, LogOut, User, Mail, Phone, GraduationCap, Calendar } from "lucide-react";
import EditProfileModal from "@/app/components/EditProfileModal";
import { useQuery, useQueryClient } from '@tanstack/react-query';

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
  userRoles?: Array<{
    role: {
      name: string;
    };
  }>;
  leadingUnits?: Array<{
    unit: {
      name: string;
      unitType: {
        name: string;
      };
    };
  }>;
  subscribedUnits?: Array<{
    unit: {
      name: string;
      unitType: {
        name: string;
      };
    };
  }>;
}

const fetchUserProfile = async (userId: string): Promise<User> => {
  const response = await fetch(`/api/user/${userId}`);
  if (!response.ok) throw new Error('Failed to fetch user data');
  return (await response.json()) as User;
};

const ProfilePage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  // Use React Query for user profile
  const userId = session?.user?.id;
  const {
    data: user,
    isLoading,
    isError,
    refetch,
  } = useQuery<User, Error>({
    queryKey: ['user-profile', userId],
    queryFn: () => fetchUserProfile(userId!),
    enabled: !!userId && status === 'authenticated',
    staleTime: 1000 * 60 * 10, // 10 minutes
    // cacheTime: 1000 * 60 * 60, // 1 hour
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
  }, [status, router]);

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      await signOut({ redirect: false });
      router.push("/login");
    } catch (error) {
      console.error("Error during logout:", error);
    } finally {
      setLogoutLoading(false);
    }
  };

  const handleEditProfile = () => {
    setIsEditModalOpen(true);
  };

  const handleProfileUpdate = async () => {
    if (!userId) return;
    await queryClient.invalidateQueries({ queryKey: ['user-profile', userId!] });
    refetch();
  };

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError || !user || typeof user !== 'object' || !('id' in user)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Failed to load user data</p>
          <Button 
            color="primary" 
            variant="flat" 
            onPress={() => refetch()}
            className="mt-4"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  const typedUser = user as unknown as User;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#181c20] via-[#23272b] to-[#101214] text-[#e1e8ed] py-8 flex flex-col items-center w-full">
      <div className="max-w-4xl w-full mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-[#b0b8c1] mt-2">Manage your account information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="w-full bg-black/40 border border-gray-800">
              <CardBody className="text-center p-8">
                <Avatar
                  src={typedUser.image || undefined}
                  name={typedUser.name}
                  size="lg"
                  className="w-32 h-32 mx-auto mb-4"
                />
                <h2 className="text-xl font-semibold mb-2">
                  {typedUser.name}
                </h2>
                <p className="text-[#b0b8c1] mb-4">{typedUser.regNo}</p>
                
                <div className="space-y-3">
                  <Button
                    color="primary"
                    variant="flat"
                    startContent={<Edit size={16} />}
                    onPress={handleEditProfile}
                    className="w-full"
                  >
                    Edit Profile
                  </Button>
                  <Button
                    color="danger"
                    variant="flat"
                    startContent={<LogOut size={16} />}
                    onPress={handleLogout}
                    isLoading={logoutLoading}
                    className="w-full"
                  >
                    Log Out
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Details Card */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="bg-black/40 border border-gray-800">
              <CardHeader>
                <h3 className="text-lg font-semibold">Personal Information</h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-[#b0b8c1]" />
                    <div>
                      <p className="text-sm text-[#b0b8c1]">Full Name</p>
                      <p className="font-medium">{typedUser.name}</p>
                    </div>
                  </div>
                  
                  <Divider className="bg-gray-700" />
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-[#b0b8c1]" />
                    <div>
                      <p className="text-sm text-[#b0b8c1]">Email</p>
                      <p className="font-medium">{typedUser.email}</p>
                    </div>
                  </div>
                  
                  <Divider className="bg-gray-700" />
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-[#b0b8c1]" />
                    <div>
                      <p className="text-sm text-[#b0b8c1]">Phone Number</p>
                      <p className="font-medium">{typedUser.phone}</p>
                    </div>
                  </div>
                  
                  <Divider className="bg-gray-700" />
                  
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="w-5 h-5 text-[#b0b8c1]" />
                    <div>
                      <p className="text-sm text-[#b0b8c1]">Registration Number</p>
                      <p className="font-medium">{typedUser.regNo}</p>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Academic Information */}
            {typedUser.programme && typedUser.programme.length > 0 ? (
              <Card className="bg-black/40 border border-gray-800">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Academic Information</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <GraduationCap className="w-5 h-5 text-[#b0b8c1]" />
                      <div>
                        <p className="text-sm text-[#b0b8c1]">Programme</p>
                        <p className="font-medium">
                          {typedUser.programme[0].programme.name}
                        </p>
                        <p className="text-sm text-[#b0b8c1]">
                          {typedUser.programme[0].programme.department.college.name} - {typedUser.programme[0].programme.department.name}
                        </p>
                      </div>
                    </div>
                    
                    <Divider className="bg-gray-700" />
                    
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-[#b0b8c1]" />
                      <div>
                        <p className="text-sm text-[#b0b8c1]">Study Period</p>
                        <p className="font-medium">
                          {typedUser.programme[0].currentStudyYear > typedUser.programme[0].programme.years ? (
                            <span className="text-yellow-500">
                              Year {typedUser.programme[0].currentStudyYear} (Programme: {typedUser.programme[0].programme.years} years)
                            </span>
                          ) : (
                            `Year ${typedUser.programme[0].currentStudyYear} of ${typedUser.programme[0].programme.years}`
                          )}
                        </p>
                        <p className="text-sm text-[#b0b8c1]">
                          Started: {typedUser.programme[0].startYear}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            ) : (
              <Card className="bg-black/40 border border-gray-800">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Academic Information</h3>
                </CardHeader>
                <CardBody>
                  <p className="text-[#b0b8c1]">No academic information available</p>
                </CardBody>
              </Card>
            )}

            {/* Roles */}
            {typedUser.userRoles && typedUser.userRoles.length > 0 ? (
              <Card className="bg-black/40 border border-gray-800">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Roles & Permissions</h3>
                </CardHeader>
                <CardBody>
                  <div className="flex flex-wrap gap-2">
                    {typedUser.userRoles.map((userRole, index) => (
                      <Chip
                        key={index}
                        color="primary"
                        variant="flat"
                        size="sm"
                      >
                        {userRole.role.name}
                      </Chip>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ) : null}

            {/* Leading Units */}
            {typedUser.leadingUnits && typedUser.leadingUnits.length > 0 ? (
              <Card className="bg-black/40 border border-gray-800">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Leading Units ({typedUser.leadingUnits.length})</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-2">
                    {typedUser.leadingUnits.map((leadingUnit, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-black/30 rounded-lg">
                        <div>
                          <p className="font-medium">{leadingUnit.unit.name}</p>
                          <p className="text-sm text-[#b0b8c1]">{leadingUnit.unit.unitType.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ) : null}

            {/* Subscribed Units */}
            {typedUser.subscribedUnits && typedUser.subscribedUnits.length > 0 ? (
              <Card className="bg-black/40 border border-gray-800">
                <CardHeader>
                  <h3 className="text-lg font-semibold">Subscribed Units ({typedUser.subscribedUnits.length})</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-2">
                    {typedUser.subscribedUnits.map((subscribedUnit, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-black/30 rounded-lg">
                        <div>
                          <p className="font-medium">{subscribedUnit.unit.name}</p>
                          <p className="text-sm text-[#b0b8c1]">{subscribedUnit.unit.unitType.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ) : null}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={typedUser}
        onUpdate={handleProfileUpdate}
      />
    </div>
  );
};

export default ProfilePage;
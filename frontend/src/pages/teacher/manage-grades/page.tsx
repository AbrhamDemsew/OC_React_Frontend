"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  mockTeacherCourses,
  mockCourseStudents,
} from "../../../lib/mock-data";

type Assignment = {
  id: string;
  name: string;
  maxPoints: number;
  weight?: number; // weight as percentage of final grade (0-100). Optional for default fallback
};

const defaultAssignmentsForCourse = (courseId: string): Assignment[] => {
  // lightweight mock assignments per course - adjustable per courseId if needed
  return [
    { id: `${courseId}-a1`, name: "Quiz 1", maxPoints: 10 },
    { id: `${courseId}-a2`, name: "Assignment", maxPoints: 30 },
    { id: `${courseId}-mid`, name: "Midterm", maxPoints: 20 },
    { id: `${courseId}-final`, name: "Final", maxPoints: 40 },
  ];
};

const letterGradeForPercent = (p: number) => {
  if (p >= 90) return "A+";
  if (p >= 85) return "A";
  if (p >= 80) return "B-";
  if (p >= 75) return "B+";
  if (p >= 70) return "B";
  if (p >= 65) return "B-";
  if (p >= 60) return "C+";
  if (p >= 50) return "C";
  return "F";
};

const cellColorClass = (percent: number) => {
  if (percent >= 75) return "bg-emerald-100 text-emerald-800";
  if (percent >= 50) return "bg-amber-100 text-amber-800";
  return "bg-red-100 text-red-800";
};

const Page: React.FC = () => {
  const courses = mockTeacherCourses;

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    courses[0]?.id ?? ""
  );

  const [assignmentsMap] = useState<Record<string, Assignment[]>>(() => {
    const m: Record<string, Assignment[]> = {};
    courses.forEach((c) => (m[c.id] = defaultAssignmentsForCourse(c.id)));
    return m;
  });

  // Persisted custom structure key per course
  const persistedKeyFor = (courseId: string) => `ocf:course:${courseId}:assessments`;

  const [assignments, setAssignments] = useState<Assignment[]>(
    () => assignmentsMap[selectedCourseId] ?? []
  );

  // Load persisted structure when course changes
  useEffect(() => {
    const key = persistedKeyFor(selectedCourseId);
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as Assignment[];
        // If parsed is valid array, use it; otherwise fallback
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAssignments(parsed);
          return;
        }
      }
    } catch (e) {
      // ignore parse errors and fall through to default
      console.warn('Failed to load persisted assessments', e);
    }

    setAssignments(assignmentsMap[selectedCourseId] ?? []);
  }, [selectedCourseId, assignmentsMap]);

  const students = useMemo(
    () => mockCourseStudents[selectedCourseId] ?? [],
    [selectedCourseId]
  );

  // scores[studentId][assignmentId] = number
  const [scores, setScores] = useState<Record<string, Record<string, number>>>({});
  const [changed, setChanged] = useState(false);

  // bulk action UI state
  const [bulkAssignmentId, setBulkAssignmentId] = useState<string | "">("");
  const [bulkValue, setBulkValue] = useState<number | "">("");

  useEffect(() => {
    // initialize scores when course changes or on mount
    const initial: Record<string, Record<string, number>> = {};
    students.forEach((s) => {
      initial[s.id] = {};
      assignments.forEach((a) => {
        initial[s.id][a.id] = 0;
      });
    });
    setScores((prev) => {
      // preserve existing scores where possible
      const next: Record<string, Record<string, number>> = {};
      students.forEach((s) => {
        next[s.id] = {};
        assignments.forEach((a) => {
          next[s.id][a.id] = prev[s.id]?.[a.id] ?? 0;
        });
      });
      return next;
    });
    setChanged(false);
  }, [selectedCourseId]);

  // When the assignments structure changes, keep scores in sync: add new assignment keys and remove old ones
  useEffect(() => {
    setScores((prev) => {
      const next: Record<string, Record<string, number>> = {};
      students.forEach((s) => {
        next[s.id] = {};
        assignments.forEach((a) => {
          next[s.id][a.id] = prev[s.id]?.[a.id] ?? 0;
        });
      });
      return next;
    });
  }, [assignments]);

  const handleScoreChange = (
    studentId: string,
    assignmentId: string,
    raw: string
  ) => {
    const a = assignments.find((x) => x.id === assignmentId);
    if (!a) return;
    let v = parseFloat(raw);
    if (Number.isNaN(v)) v = 0;
    if (v < 0) v = 0;
    if (v > a.maxPoints) v = a.maxPoints;

    setScores((prev) => ({
      ...prev,
      [studentId]: { ...(prev[studentId] ?? {}), [assignmentId]: v },
    }));
    setChanged(true);
  };

  const totalsForStudent = (studentId: string) => {
    const studentScores = scores[studentId] ?? {};
    // If assignments contain weights, compute weighted percent; otherwise use simple points percent
    const hasWeights = assignments.some((a) => typeof a.weight === "number");
    if (!hasWeights) {
      let obtained = 0;
      let max = 0;
      assignments.forEach((a) => {
        obtained += Number(studentScores[a.id] ?? 0);
        max += a.maxPoints;
      });
      const percent = max === 0 ? 0 : (obtained / max) * 100;
      return { obtained, max, percent, letter: letterGradeForPercent(percent) };
    }

    // Weighted percent calculation: each assignment contributes (score / maxPoints) * weight
    let weightedPercent = 0;
    let totalWeight = 0;
    assignments.forEach((a) => {
      const w = Number(a.weight ?? 0);
      const sc = Number(studentScores[a.id] ?? 0);
      if (a.maxPoints > 0) {
        weightedPercent += (sc / a.maxPoints) * w;
      }
      totalWeight += w;
    });
    // If totalWeight is 0 fallback to unweighted
    const percent = totalWeight === 0 ? 0 : (weightedPercent / totalWeight) * 100;
    // For displayed totals, compute obtained as sum of scores and max as sum of maxPoints for UX
    const obtained = assignments.reduce((sum, a) => sum + Number(studentScores[a.id] ?? 0), 0);
    const max = assignments.reduce((sum, a) => sum + a.maxPoints, 0);
    return { obtained, max, percent, letter: letterGradeForPercent(percent) };
  };

  const applyBulkToAssignment = () => {
    if (!bulkAssignmentId) return;
    const a = assignments.find((x) => x.id === bulkAssignmentId);
    if (!a) return;
    let v = typeof bulkValue === "number" ? bulkValue : parseFloat(String(bulkValue));
    if (Number.isNaN(v)) v = 0;
    if (v < 0) v = 0;
    if (v > a.maxPoints) v = a.maxPoints;

    setScores((prev) => {
      const next = { ...prev };
      students.forEach((s) => {
        next[s.id] = { ...(next[s.id] ?? {}) };
        next[s.id][a.id] = v;
      });
      return next;
    });
    setChanged(true);
  };

  const saveAll = () => {
    // Collect changed payload - in real app we'd send to API
    const payload: Array<{ studentId: string; assignmentId: string; score: number }> = [];
    Object.entries(scores).forEach(([studentId, as]) => {
      Object.entries(as).forEach(([assignmentId, score]) => {
        payload.push({ studentId, assignmentId, score });
      });
    });
    // For demo, we'll save scores to localStorage per course so they persist across refreshes
    try {
      const scoresKey = `ocf:course:${selectedCourseId}:scores`;
      localStorage.setItem(scoresKey, JSON.stringify(scores));
      // Also persist current structure so the UI remains consistent
      const structureKey = persistedKeyFor(selectedCourseId);
      localStorage.setItem(structureKey, JSON.stringify(assignments));
    } catch (e) {
      console.warn('Failed to persist scores/structure locally', e);
    }
    console.log("Saving scores for course", selectedCourseId, payload);
    alert("Scores saved successfully.");
    setChanged(false);
  };

  return (
    <main className="container mx-auto px-4 py-6 max-w-7xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Manage Grades</h1>
        <p className="text-sm text-muted-foreground mt-1">Enter and manage student scores for your courses.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <section className="flex-1">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center mb-4">
            <label className="flex items-center gap-2">
              <span className="text-sm font-medium">Course</span>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="ml-2 border rounded px-2 py-1 text-foreground bg-transparent"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2">
              <span className="text-sm font-medium">Filter Assignment</span>
              <select
                value={""}
                onChange={() => {}}
                className="ml-2 border rounded px-2 py-1 text-foreground bg-transparent"
              >
                <option value="">All assignments</option>
                {assignments.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.maxPoints})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="overflow-auto border rounded">
            <table className="w-full table-auto min-w-[700px]">
              <thead >
                <tr>
                  <th className="p-2 text-left">Student</th>
                  {assignments.map((a) => (
                    <th key={a.id} className="p-2 text-left">
                      <div className="flex flex-col">
                        <span className="font-medium">{a.name}</span>
                        <small className="text-xs text-muted-foreground">Max: {a.maxPoints}</small>
                      </div>
                    </th>
                  ))}
                  <th className="p-2 text-left">Total</th>
                  <th className="p-2 text-left">Letter</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => {
                  const t = totalsForStudent(s.id);
                  return (
                    <tr key={s.id} className="border-t">
                      <td className="p-2 align-top">
                        <div className="text-sm font-medium">{s.name}</div>
                        <div className="text-xs text-muted-foreground">{s.studentId}</div>
                      </td>
                      {assignments.map((a) => {
                        const val = scores[s.id]?.[a.id] ?? 0;
                        const percent = a.maxPoints === 0 ? 0 : (val / a.maxPoints) * 100;
                        return (
                          <td key={a.id} className={`p-2 align-top`}>
                            <div className={`rounded-sm p-1 ${cellColorClass(percent)}`}>
                              <input
                                type="number"
                                min={0}
                                max={a.maxPoints}
                                value={val}
                                onChange={(e) => handleScoreChange(s.id, a.id, e.target.value)}
                                className="w-full bg-transparent outline-none text-sm"
                              />
                            </div>
                          </td>
                        );
                      })}
                      <td className="p-2 align-top">
                        <div className="text-sm font-semibold">{t.obtained}/{t.max}</div>
                        <div className="text-xs text-muted-foreground">{t.percent.toFixed(1)}%</div>
                      </td>
                      <td className="p-2 align-top">
                        <div className="text-sm font-semibold">{t.letter}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="w-full md:w-72 p-4 border rounded ">
          <h3 className="font-semibold">Quick Tools</h3>
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Assessment Structure</div>
              <div className="text-xs text-muted-foreground">Customize</div>
            </div>
            <div className="mt-2 space-y-2 max-h-64 overflow-auto pr-2">
              {assignments.map((a, idx) => (
                <div key={a.id} className="flex gap-2 items-center">
                  <input
                    className="border px-2 py-1 rounded text-sm flex-1 bg-transparent"
                    value={a.name}
                    onChange={(e) => {
                      const next = [...assignments];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setAssignments(next);
                      setChanged(true);
                    }}
                  />
                  <input
                    type="number"
                    min={0}
                    className="w-16 border px-2 py-1 rounded text-sm bg-transparent"
                    value={a.maxPoints}
                    onChange={(e) => {
                      const v = Number(e.target.value || 0);
                      const next = [...assignments];
                      next[idx] = { ...next[idx], maxPoints: v };
                      setAssignments(next);
                      setChanged(true);
                    }}
                    title="Max points"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    className="w-20 border px-2 py-1 rounded text-sm bg-transparent"
                    value={a.weight ?? ''}
                    onChange={(e) => {
                      const v = e.target.value === '' ? undefined : Number(e.target.value);
                      const next = [...assignments];
                      next[idx] = { ...next[idx], weight: v };
                      setAssignments(next);
                      setChanged(true);
                    }}
                    placeholder="%"
                    title="Weight (%) towards final grade"
                  />
                  <button
                    className="text-red-600 text-sm"
                    onClick={() => {
                      const next = assignments.filter((x) => x.id !== a.id);
                      setAssignments(next);
                      setChanged(true);
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const id = `${selectedCourseId}-a${Date.now()}`;
                    const next = [...assignments, { id, name: 'New', maxPoints: 10, weight: 0 }];
                    setAssignments(next);
                    setChanged(true);
                  }}
                  className="border px-2 py-1 rounded text-sm"
                >
                  + Add
                </button>
                <button
                  onClick={() => {
                    // reset to default from assignmentsMap
                    const next = assignmentsMap[selectedCourseId] ?? defaultAssignmentsForCourse(selectedCourseId);
                    setAssignments(next);
                    try {
                      localStorage.removeItem(persistedKeyFor(selectedCourseId));
                    } catch {}
                    setChanged(true);
                  }}
                  className="border px-2 py-1 rounded text-sm"
                >
                  Reset
                </button>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => {
                  // save structure to localStorage
                  try {
                    localStorage.setItem(persistedKeyFor(selectedCourseId), JSON.stringify(assignments));
                    alert('Assessment structure saved.');
                  } catch (e) {
                    console.warn('Failed to save structure', e);
                    alert('Failed to save structure locally.');
                  }
                }}
                className="flex-1 bg-sky-600 text-white px-3 py-1 rounded"
              >
                Save structure
              </button>
              <button
                onClick={() => {
                  // discard local edits: reload from persisted or default
                  try {
                    const raw = localStorage.getItem(persistedKeyFor(selectedCourseId));
                    if (raw) {
                      setAssignments(JSON.parse(raw));
                    } else {
                      setAssignments(assignmentsMap[selectedCourseId] ?? defaultAssignmentsForCourse(selectedCourseId));
                    }
                  } catch (e) {
                    setAssignments(assignmentsMap[selectedCourseId] ?? defaultAssignmentsForCourse(selectedCourseId));
                  }
                }}
                className="px-3 py-1 border rounded"
              >
                Discard
              </button>
            </div>
          </div>
          <div className="mt-3">
            <div className="text-sm font-medium">Grade Scale</div>
            <ul className="text-xs mt-2 space-y-1 text-muted-foreground">
              <li>90-100: A+</li>
              <li>85-89: A</li>
              <li>80-84: A-</li>
              <li>75-79: B+</li>
              <li>70-74: B</li>
              <li>65-69: B-</li>
              <li>60-64: C+</li>
              <li>50-59: C</li>
              <li>45-50: D</li>
              <li>&lt;45:   F</li>
            </ul>
          </div>

          <div className="mt-4">
            <div className="text-sm font-medium">Bulk edit</div>
            <div className="mt-2 flex flex-col gap-2">
              <select
                value={bulkAssignmentId}
                onChange={(e) => setBulkAssignmentId(e.target.value)}
                className="border px-2 py-1 rounded text-foreground bg-transparent"
              >
                <option value="">Choose assignment</option>
                {assignments.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} (Max {a.maxPoints})
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Score to apply"
                value={bulkValue as any}
                onChange={(e) => setBulkValue(e.target.value === "" ? "" : Number(e.target.value))}
                className="border px-2 py-1 rounded"
              />

              <button
                onClick={applyBulkToAssignment}
                className="bg-sky-600 text-white px-3 py-1 rounded disabled:opacity-50"
              >
                Apply to class
              </button>
            </div>
          </div>

          <div className="mt-6">
            <div className="text-sm font-medium">Save</div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={saveAll}
                disabled={!changed}
                className="flex-1 bg-emerald-600 text-white px-3 py-2 rounded disabled:opacity-50"
              >
                Save all changes
              </button>
              <button
                onClick={() => {
                  setScores((prev) => prev); // noop - placeholder for discard
                }}
                className="px-3 py-2 border rounded"
              >
                Discard
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Page;

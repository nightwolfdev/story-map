import { Injectable, signal } from "@angular/core";

import { DataExport } from "./story-map.store";

@Injectable({
    providedIn: 'root'
})
export class ExamplesStore {
    private readonly _examples = signal<DataExport[]>([
        {
            activities: [
                {
                    description: 'Discover Products',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Browse products',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View product categories',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Search for products',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Filter search results',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Evaluate products',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View product details',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Read customer reviews',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Compare products',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Manage Shopping Cart',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Add products',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Select product options',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Specify quantity',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Add product to cart',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Review cart',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View cart contents',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Update quantities',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Remove products',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Complete Purchase',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Enter shipping information',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Provide shipping address',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Select shipping method',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Submit payment',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter payment details',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Review order total',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Place order',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Track Order',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'View order information',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View order confirmation',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Access order history',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Track shipment',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View shipping status',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Receive delivery notifications',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                }
            ],
            objective: 'Enable customers to easily discover products, make purchases, and track their orders through a convenient and intuitive online shopping experience.',
            title: 'Online Shopping',
            version: 1
        },
        {
            activities: [
                {
                    description: 'Manage Account',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Register account',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter personal information',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Create login credentials',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Verify email address',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Manage profile',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Update profile information',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Change password',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Manage Projects',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Create project',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter project name',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Add project description',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign team members',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Organize projects',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View project list',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Archive project',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Delete project',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Manage Tasks',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Create tasks',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter task details',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign task owner',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Set due date',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Update tasks',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Change task status',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Edit task details',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Add comments',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Collaborate',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Manage team members',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Invite team members',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Remove team members',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign permissions',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Communicate',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Comment on tasks',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Mention team members',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Monitor Progress',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'View project progress',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View task completion',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'View overdue tasks',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Generate reports',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View project summary',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Export project report',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                }
            ],
            objective: 'Provide teams with a centralized platform to plan projects, organize tasks, collaborate effectively, and monitor progress from start to completion.',
            title: 'Project Management',
            version: 1
        },
        {
            activities: [
                {
                    description: 'Manage Teams',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Create team',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter team name',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Select age group',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign coach',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Manage team information',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Update team details',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Manage team roster',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Manage Players',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Register players',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter player information',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign player to team',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Record emergency contacts',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Maintain roster',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Update player information',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Transfer player between teams',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Schedule Events',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Schedule practices',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Select practice date',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign location',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Notify team members',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Schedule games',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter opponent information',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Set game date and time',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Assign field',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Manage Games',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Record game information',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Enter starting lineup',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Record game result',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Track game statistics',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Review performance',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'View player statistics',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'View team statistics',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                },
                {
                    description: 'Communicate',
                    id: crypto.randomUUID(),
                    steps: [
                        {
                            description: 'Send announcements',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Create announcement',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Select recipients',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Publish announcement',
                                    id: crypto.randomUUID()
                                }
                            ]
                        },
                        {
                            description: 'Share schedules',
                            id: crypto.randomUUID(),
                            tasks: [
                                {
                                    description: 'Share practice schedule',
                                    id: crypto.randomUUID()
                                },
                                {
                                    description: 'Share game schedule',
                                    id: crypto.randomUUID()
                                }
                            ]
                        }
                    ]
                }
            ],
            objective: 'Provide coaches and administrators with a centralized platform to manage teams, organize schedules, track game performance, and communicate with players and families.',
            title: 'Sports Team Management',
            version: 1
        },
    ]);

    readonly examples = this._examples.asReadonly();
}
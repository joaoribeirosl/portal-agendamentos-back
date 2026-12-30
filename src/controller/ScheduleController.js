import ScheduleModel from "../model/ScheduleModel.js"
import bcryptjs from "bcryptjs"
class ScheduleController {

    async getOne(request, response) {
        const { id } = request.params

        try {
            const schedule = await ScheduleModel.findById(id).select("-password")

            if (schedule) {
                return response.json(schedule)
            }
            response.json({ message: "Schedule not found!" })
        } catch (error) {
            response.status(400).json({ message: "Unexpected error!" })
        }
    }

    async index(request, response) {
        const schedule = await ScheduleModel.find().select("-password")
        response.json({ items: schedule })
    }

    async store(request, response) {
        const { name, password, birthDate, schedulingDate, schedulingTime, status } = request.body
        
        try {
            const passwordHash = await bcryptjs.hash(password, 12)
            await ScheduleModel.create({
                name,
                password: passwordHash,
                birthDate,
                schedulingDate,
                schedulingTime,
                status,
            })
            response.json({ message: "Schedule created!" })
        } catch (error) {
            response.status(400).json({ message: error.message })
        }
    }

    async update(request, response) {

        const { id } = request.params
        const { name, password, birthDate, schedulingDate, schedulingTime, status } = request.body

        try {

            const updateData = { name, birthDate, schedulingDate, schedulingTime, status }
            if (password) {
                updateData.password = await bcryptjs.hash(password, 12)
            }

            await ScheduleModel.findByIdAndUpdate(id, updateData, { new: true })

            return response.json({ message: "Schedule updated!" })

        } catch (error) {
            response.status(400).json({ message: error.message })
        }
    }

    async remove(request, response) {
        const { id } = request.params

        const schedule = await ScheduleModel.findById(id)

        if (schedule) {
            await schedule.remove()
            return response.json({ message: "Schedule deleted!" })
        }
        response.status(404).json({ message: "Schedule not found!" })

    }

    async getSchedulingDate(request, response) {
        const { schedulingDate } = request.params

        try {
            const countDate = await ScheduleModel.find({ schedulingDate: schedulingDate }).count()
            response.json({ item: countDate })

        }catch(error){
            response.json({message: error.message})
        }


    }

    async getSchedulingTime(request, response) {
        const { schedulingDate, schedulingTime } = request.params

        try{
            const countTime = await ScheduleModel.find(
                {
                    schedulingDate: schedulingDate,
                    schedulingTime: schedulingTime,
                }
            ).count()
    
            response.json({ item: countTime })

        }catch(error){
            response.json({message: error.message})
        }

    }


}

export default ScheduleController
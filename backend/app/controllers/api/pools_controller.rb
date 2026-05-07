class Api::PoolsController < ApplicationController
	before_action :set_pool, only: [:show, :update, :destroy]

	def index
		pools = Pool.all.includes(:spendings)
		render json: pools.as_json(methods: [:total_spent])
	end

	def show
		render json: @pool.as_json(methods: [:total_spent], include: { spendings: { include: :person } })
	end

	def create
		pool = Pool.new(pool_params)
		if pool.save
			render json: pool, status: :created
		else
			render json: { errors: pool.errors.full_messages }, status: :unprocessable_entity
		end
	end

	def update
		if @pool.update(pool_params)
			render json: @pool
		else
			render json: { errors: @pool.errors.full_messages }, status: :unprocessable_entity
		end
	end

	def destroy
		@pool.destroy
		head :no_content
	end

	private

	def set_pool
		@pool = Pool.includes(spendings: :person).find(params[:id])
	end

	def pool_params
		params.require(:pool).permit(:title, :period, :start_date)
	end
end
